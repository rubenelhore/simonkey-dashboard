export default function DashboardSimplePage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Simonkey Dashboard (Versión Simple)
          </h1>
          <p className="text-gray-600">
            Test con clases básicas de Tailwind CSS
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">
              Usuarios Activos Mensuales (MAU)
            </h3>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              25,000
            </div>
            <div className="flex items-center text-sm text-green-600">
              <span>+12.5%</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">
              Usuarios Activos Diarios (DAU)
            </h3>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              1,250
            </div>
            <div className="flex items-center text-sm text-green-600">
              <span>+8.3%</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">
              Score de Engagement
            </h3>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              78
            </div>
            <div className="flex items-center text-sm text-green-600">
              <span>+5.2%</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">
              Tiempo Promedio de Sesión
            </h3>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              18.5 min
            </div>
            <div className="flex items-center text-sm text-red-600">
              <span>-2.1%</span>
            </div>
          </div>
        </div>

        {/* Charts Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Usuarios Activos - Últimos 7 días
            </h3>
            <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
              <p className="text-gray-500">Área para gráfico de líneas</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Distribución de Suscripciones
            </h3>
            <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
              <p className="text-gray-500">Área para gráfico de dona</p>
            </div>
          </div>
        </div>

        {/* Engagement Stats */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">
            Métricas de Engagement
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">45,000</div>
              <div className="text-sm text-gray-500">Sesiones Totales</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">25,000</div>
              <div className="text-sm text-gray-500">Usuarios Activos</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">1.8</div>
              <div className="text-sm text-gray-500">Sesiones por Usuario</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">78</div>
              <div className="text-sm text-gray-500">Score de Engagement</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}