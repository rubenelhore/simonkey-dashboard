'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Settings,
  User,
  Bell,
  Shield,
  Palette,
  Database,
  Mail,
  Key,
  Globe,
  Smartphone,
  Save,
  RefreshCw,
  Download,
  Upload,
  Eye,
  EyeOff,
  Check,
  X
} from 'lucide-react';

export default function SettingsPage() {
  const [showApiKey, setShowApiKey] = useState(false);
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'profile', label: 'Perfil', icon: User },
    { id: 'notifications', label: 'Notificaciones', icon: Bell },
    { id: 'security', label: 'Seguridad', icon: Shield },
    { id: 'appearance', label: 'Apariencia', icon: Palette },
    { id: 'integrations', label: 'Integraciones', icon: Database },
  ];

  const notificationSettings = [
    {
      id: 'email_alerts',
      title: 'Alertas por Email',
      description: 'Recibir notificaciones importantes por correo',
      enabled: true
    },
    {
      id: 'push_notifications',
      title: 'Notificaciones Push',
      description: 'Notificaciones en tiempo real en el navegador',
      enabled: true
    },
    {
      id: 'sms_alerts',
      title: 'Alertas SMS',
      description: 'Alertas críticas del sistema por SMS',
      enabled: false
    },
    {
      id: 'weekly_reports',
      title: 'Reportes Semanales',
      description: 'Resumen semanal de métricas y actividad',
      enabled: true
    }
  ];

  const integrations = [
    {
      name: 'Google Analytics',
      status: 'connected',
      description: 'Seguimiento de usuarios y comportamiento',
      lastSync: '2025-09-23 17:30'
    },
    {
      name: 'Firebase',
      status: 'connected',
      description: 'Base de datos y autenticación',
      lastSync: '2025-09-23 17:35'
    },
    {
      name: 'Stripe',
      status: 'disconnected',
      description: 'Procesamiento de pagos',
      lastSync: 'N/A'
    },
    {
      name: 'SendGrid',
      status: 'connected',
      description: 'Envío de emails transaccionales',
      lastSync: '2025-09-23 17:25'
    }
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      'connected': 'default',
      'disconnected': 'secondary',
      'error': 'destructive'
    } as const;
    return variants[status as keyof typeof variants] || 'secondary';
  };

  const getStatusText = (status: string) => {
    const text = {
      'connected': 'Conectado',
      'disconnected': 'Desconectado',
      'error': 'Error'
    };
    return text[status as keyof typeof text] || status;
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nombre de la Organización</label>
                <Input defaultValue="Simonkey" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Dominio</label>
                <Input defaultValue="simonkey.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Zona Horaria</label>
                <Input defaultValue="America/Mexico_City" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Idioma</label>
                <Input defaultValue="Español (México)" />
              </div>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-semibold">
                SA
              </div>
              <div className="space-y-2">
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Cambiar Avatar
                </Button>
                <div className="text-sm text-muted-foreground">JPG, PNG o GIF (máx. 2MB)</div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nombre</label>
                <Input defaultValue="Super" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Apellido</label>
                <Input defaultValue="Admin" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input defaultValue="admin@simonkey.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Teléfono</label>
                <Input defaultValue="+52 55 1234 5678" />
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-6">
            {notificationSettings.map((setting) => (
              <div key={setting.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="font-medium">{setting.title}</div>
                  <div className="text-sm text-muted-foreground">{setting.description}</div>
                </div>
                <Button
                  variant={setting.enabled ? "default" : "outline"}
                  size="sm"
                  className="ml-4"
                >
                  {setting.enabled ? (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      Activado
                    </>
                  ) : (
                    <>
                      <X className="h-4 w-4 mr-2" />
                      Desactivado
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  Contraseña
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Contraseña Actual</label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nueva Contraseña</label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Confirmar Nueva Contraseña</label>
                  <Input type="password" />
                </div>
                <Button>Cambiar Contraseña</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  API Keys
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Input
                    value={showApiKey ? "sk_live_123456789abcdef..." : "sk_live_•••••••••••••••"}
                    readOnly
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowApiKey(!showApiKey)}
                  >
                    {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                  <Button variant="outline" size="sm">
                    Regenerar
                  </Button>
                </div>
                <div className="text-sm text-muted-foreground">
                  Usa esta clave para acceder a la API de Simonkey
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sesiones Activas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Globe className="h-5 w-5 text-blue-600" />
                      <div>
                        <div className="font-medium">Chrome en macOS</div>
                        <div className="text-sm text-muted-foreground">IP: 192.168.1.100 • México</div>
                      </div>
                    </div>
                    <Badge variant="default">Actual</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Smartphone className="h-5 w-5 text-blue-600" />
                      <div>
                        <div className="font-medium">Safari en iOS</div>
                        <div className="text-sm text-muted-foreground">IP: 10.0.0.50 • México</div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Cerrar Sesión</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'appearance':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Tema</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg cursor-pointer hover:bg-muted/50">
                    <div className="w-full h-20 bg-white border rounded mb-2"></div>
                    <div className="text-sm text-center">Claro</div>
                  </div>
                  <div className="p-4 border border-blue-600 rounded-lg cursor-pointer bg-blue-50">
                    <div className="w-full h-20 bg-gray-900 border rounded mb-2"></div>
                    <div className="text-sm text-center">Oscuro</div>
                  </div>
                  <div className="p-4 border rounded-lg cursor-pointer hover:bg-muted/50">
                    <div className="w-full h-20 bg-gradient-to-br from-white to-gray-900 border rounded mb-2"></div>
                    <div className="text-sm text-center">Auto</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Color Principal</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-6 gap-3">
                  {['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#6B7280'].map((color) => (
                    <div
                      key={color}
                      className="w-10 h-10 rounded-full cursor-pointer border-2 border-transparent hover:border-gray-300"
                      style={{ backgroundColor: color }}
                    ></div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'integrations':
        return (
          <div className="space-y-6">
            {integrations.map((integration, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                        <Database className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="font-medium">{integration.name}</div>
                        <div className="text-sm text-muted-foreground">{integration.description}</div>
                        {integration.lastSync !== 'N/A' && (
                          <div className="text-xs text-muted-foreground mt-1">
                            Última sincronización: {integration.lastSync}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={getStatusBadge(integration.status)}>
                        {getStatusText(integration.status)}
                      </Badge>
                      <Button
                        variant={integration.status === 'connected' ? 'outline' : 'default'}
                        size="sm"
                      >
                        {integration.status === 'connected' ? 'Desconectar' : 'Conectar'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Settings className="h-8 w-8 text-blue-600" />
            Configuración
          </h1>
          <p className="text-muted-foreground">
            Gestiona las configuraciones del sistema y tu cuenta
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar Config
          </Button>
          <Button size="sm">
            <Save className="h-4 w-4 mr-2" />
            Guardar Cambios
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "default" : "ghost"}
              className="flex items-center gap-2"
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </Button>
          );
        })}
      </div>

      {/* Tab Content */}
      <Card>
        <CardHeader>
          <CardTitle>{tabs.find(tab => tab.id === activeTab)?.label}</CardTitle>
        </CardHeader>
        <CardContent>
          {renderTabContent()}
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-2">
        <Button variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          Restablecer
        </Button>
        <Button>
          <Save className="h-4 w-4 mr-2" />
          Guardar Cambios
        </Button>
      </div>
    </div>
  );
}