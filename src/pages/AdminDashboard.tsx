import React from "react";
import { Link } from "react-router-dom";

export const AdminDashboard: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Panel de Administración
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card para Productos */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <svg
                className="w-8 h-8 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
            </div>
            <h2 className="text-xl font-semibold ml-4">Productos</h2>
          </div>
          <p className="text-gray-600 mb-4">
            Administra todos los productos de tu tienda
          </p>
          <div className="space-y-2">
            <Link
              to="/admin/products"
              className="block w-full text-center bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors"
            >
              Ver Productos
            </Link>
            <Link
              to="/admin/products/create"
              className="block w-full text-center bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition-colors"
            >
              Crear Producto
            </Link>
          </div>
        </div>

        {/* Card para Estadísticas */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center mb-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <svg
                className="w-8 h-8 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h2 className="text-xl font-semibold ml-4">Estadísticas</h2>
          </div>
          <p className="text-gray-600 mb-4">
            Visualiza las métricas de tu tienda
          </p>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Productos:</span>
              <span className="font-semibold">0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Stock Total:</span>
              <span className="font-semibold">0</span>
            </div>
          </div>
        </div>

        {/* Card para Acciones Rápidas */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center mb-4">
            <div className="bg-yellow-100 p-3 rounded-lg">
              <svg
                className="w-8 h-8 text-yellow-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h2 className="text-xl font-semibold ml-4">Acciones Rápidas</h2>
          </div>
          <div className="space-y-3">
            <Link
              to="/store"
              className="block w-full text-left p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors"
            >
              Ver Tienda Pública
            </Link>
            <button className="w-full text-left p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors">
              Revisar Stock Bajo
            </button>
            <button className="w-full text-left p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors">
              Configuración
            </button>
          </div>
        </div>
      </div>

      {/* Últimos Productos */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Productos Recientes</h2>
        <div className="text-center py-8 text-gray-500">
          <p>No hay productos aún</p>
          <Link
            to="/admin/products/create"
            className="inline-block mt-2 text-blue-600 hover:text-blue-800"
          >
            ¡Crea tu primer producto!
          </Link>
        </div>
      </div>
    </div>
  );
};
