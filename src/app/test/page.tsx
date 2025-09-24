export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Test de Tailwind CSS
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-blue-600 mb-4">Card 1</h2>
            <p className="text-gray-600">Este es un test básico de Tailwind CSS.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-green-600 mb-4">Card 2</h2>
            <p className="text-gray-600">Si ves estilos aquí, Tailwind funciona.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-purple-600 mb-4">Card 3</h2>
            <p className="text-gray-600">Deberías ver grid, colores y spacing.</p>
          </div>
        </div>

        <div className="bg-blue-500 text-white p-4 rounded-lg mb-4">
          <p className="font-medium">Botón de prueba con fondo azul</p>
        </div>

        <div className="flex space-x-4">
          <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">
            Botón Rojo
          </button>
          <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">
            Botón Verde
          </button>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded">
            Botón Amarillo
          </button>
        </div>
      </div>
    </div>
  );
}