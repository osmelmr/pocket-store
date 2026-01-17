import React, { useState, useEffect } from "react";
import type { Product } from "../types/product";

// Mock de productos para la tienda
const initialProducts: Product[] = [
  {
    id: "550e8400-e29b-41d4-a716-446655440000",
    owner: "123e4567-e89b-12d3-a456-426614174000",
    name: "Laptop Gamer Pro",
    description:
      "Laptop de alto rendimiento para gaming con RTX 4070, 32GB RAM, 1TB SSD",
    category: "cat-electro-001",
    category_name: "Electrónica",
    price: 1299.99,
    stock: 15,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
    image_public_id: "products/laptop-gamer-pro",
    created_at: "2024-01-15T10:30:00Z",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440001",
    owner: "123e4567-e89b-12d3-a456-426614174000",
    name: "Smartphone Ultra",
    description:
      "Teléfono con cámara de 108MP, pantalla AMOLED 120Hz, 256GB almacenamiento",
    category: "cat-electro-002",
    category_name: "Electrónica",
    price: 899.99,
    stock: 8,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    image_public_id: "products/smartphone-ultra",
    created_at: "2024-01-10T14:20:00Z",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440002",
    owner: "123e4567-e89b-12d3-a456-426614174000",
    name: "Auriculares Bluetooth Premium",
    description: "Sonido Hi-Fi con cancelación activa de ruido, 30h batería",
    category: "cat-audio-001",
    category_name: "Audio",
    price: 199.99,
    stock: 0,
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    image_public_id: "products/auriculares-bluetooth",
    created_at: "2024-01-05T09:15:00Z",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440003",
    owner: "123e4567-e89b-12d3-a456-426614174000",
    name: "Reloj Inteligente Pro",
    description: "Monitoreo de salud, GPS, notificaciones, resistente al agua",
    category: "cat-wear-001",
    category_name: "Wearables",
    price: 249.99,
    stock: 25,
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
    image_public_id: "products/reloj-inteligente",
    created_at: "2024-01-08T11:45:00Z",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440004",
    owner: "123e4567-e89b-12d3-a456-426614174000",
    name: 'Tablet Pro 12.9"',
    description:
      "Tablet para productividad y creatividad con lápiz digital incluido",
    category: "cat-electro-001",
    category_name: "Electrónica",
    price: 599.99,
    stock: 5,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
    image_public_id: "products/tablet-pro",
    created_at: "2024-01-12T16:10:00Z",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440005",
    owner: "123e4567-e89b-12d3-a456-426614174000",
    name: "Cámara Mirrorless 4K",
    description: "Cámara profesional con sensor full-frame y grabación 4K",
    category: "cat-electro-003",
    category_name: "Fotografía",
    price: 1499.99,
    stock: 3,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop",
    image_public_id: "products/camara-mirrorless",
    created_at: "2024-01-20T09:30:00Z",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440006",
    owner: "123e4567-e89b-12d3-a456-426614174000",
    name: "Altavoz Inteligente",
    description: "Altavoz con asistente de voz, sonido 360°, control por app",
    category: "cat-audio-001",
    category_name: "Audio",
    price: 149.99,
    stock: 12,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=300&fit=crop",
    image_public_id: "products/altavoz-inteligente",
    created_at: "2024-01-18T14:15:00Z",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440007",
    owner: "123e4567-e89b-12d3-a456-426614174000",
    name: 'Monitor Gaming 27"',
    description: "Monitor QHD 144Hz, 1ms respuesta, FreeSync Premium",
    category: "cat-electro-001",
    category_name: "Electrónica",
    price: 349.99,
    stock: 7,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=300&fit=crop",
    image_public_id: "products/monitor-gaming",
    created_at: "2024-01-22T11:20:00Z",
  },
];

export const Store: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [filteredProducts, setFilteredProducts] =
    useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"name" | "price" | "rating" | "newest">(
    "newest",
  );
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Obtener categorías únicas
  const categories = ["all", ...new Set(products.map((p) => p.category_name))];

  // Filtrar y ordenar productos
  useEffect(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" ||
        product.category_name === selectedCategory;
      const hasStock = product.stock > 0; // Solo mostrar productos con stock
      return matchesSearch && matchesCategory && hasStock;
    });

    // Ordenar
    result = result.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price":
          return a.price - b.price;
        case "rating":
          return b.rating - a.rating;
        case "newest":
          return (
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
        default:
          return 0;
      }
    });

    setFilteredProducts(result);
  }, [products, searchTerm, selectedCategory, sortBy]);

  // Funciones del carrito
  const addToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (product && product.stock > 0) {
      setCart((prev) => ({
        ...prev,
        [productId]: (prev[productId] || 0) + 1,
      }));

      // Actualizar stock localmente (en una app real, esto se haría en el backend)
      setProducts((prev) =>
        prev.map((p) =>
          p.id === productId ? { ...p, stock: p.stock - 1 } : p,
        ),
      );
    }
  };

  const removeFromCart = (productId: string) => {
    const quantity = cart[productId];
    if (quantity > 0) {
      const newCart = { ...cart };
      if (quantity === 1) {
        delete newCart[productId];
      } else {
        newCart[productId] = quantity - 1;
      }
      setCart(newCart);

      // Restaurar stock
      setProducts((prev) =>
        prev.map((p) =>
          p.id === productId ? { ...p, stock: p.stock + 1 } : p,
        ),
      );
    }
  };

  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [productId, quantity]) => {
      const product = products.find((p) => p.id === productId);
      return total + (product?.price || 0) * quantity;
    }, 0);
  };

  const getCartItemCount = () => {
    return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  };

  const clearCart = () => {
    // Restaurar todo el stock
    const restoredProducts = products.map((product) => {
      const quantityInCart = cart[product.id] || 0;
      return { ...product, stock: product.stock + quantityInCart };
    });

    setProducts(restoredProducts);
    setCart({});
    setIsCartOpen(false);
  };

  const handleCheckout = () => {
    if (Object.keys(cart).length === 0) {
      alert("Tu carrito está vacío");
      return;
    }

    alert(
      `¡Compra realizada por $${getCartTotal().toFixed(2)}! Gracias por tu compra.`,
    );
    clearCart();
  };

  // Renderizar estrellas de rating
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-4 h-4 ${star <= Math.round(rating) ? "text-yellow-400" : "text-gray-300"}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="ml-1 text-sm text-gray-600">{rating.toFixed(1)}</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header/Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-800">Mi Tienda</h1>
              <span className="ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                Demo
              </span>
            </div>

            {/* Barra de búsqueda */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar productos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <svg
                  className="absolute left-3 top-2.5 w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>

            {/* Acciones */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => (window.location.href = "/admin")}
                className="px-4 py-2 text-blue-600 hover:text-blue-800"
              >
                Panel Admin
              </button>

              {/* Carrito */}
              <button
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="relative p-2 hover:bg-gray-100 rounded-lg"
              >
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {getCartItemCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {getCartItemCount()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Filtros */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Filtrar por:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "all" ? "Todas las categorías" : category}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Ordenar por:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="newest">Más recientes</option>
                <option value="name">Nombre (A-Z)</option>
                <option value="price">Precio (menor a mayor)</option>
                <option value="rating">Mejor valorados</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Info */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Nuestros Productos
          </h2>
          <p className="text-gray-600">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1
              ? "producto disponible"
              : "productos disponibles"}
          </p>
        </div>

        {/* Grid de productos */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const inCart = cart[product.id] || 0;
              return (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {/* Imagen del producto */}
                  <div className="relative h-48 bg-gray-100">
                    <img
                      src={product.image || "https://via.placeholder.com/300"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://via.placeholder.com/300";
                      }}
                    />
                    {/* Badge de categoría */}
                    <span className="absolute top-2 left-2 px-2 py-1 text-xs font-medium bg-white/90 text-gray-800 rounded">
                      {product.category_name}
                    </span>
                    {/* Badge de rating */}
                    <span className="absolute top-2 right-2 px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded flex items-center">
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {product.rating.toFixed(1)}
                    </span>
                  </div>

                  {/* Contenido */}
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 truncate">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2 h-10">
                      {product.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <span className="text-lg font-bold text-gray-900">
                          ${product.price.toFixed(2)}
                        </span>
                        <p className="text-xs text-gray-500 mt-1">
                          {product.stock > 0 ? (
                            <span className="text-green-600">
                              ✓ En stock ({product.stock} disponibles)
                            </span>
                          ) : (
                            <span className="text-red-600">✗ Agotado</span>
                          )}
                        </p>
                      </div>

                      {/* Botón de agregar al carrito */}
                      <button
                        onClick={() => addToCart(product.id)}
                        disabled={product.stock === 0}
                        className={`px-4 py-2 rounded-lg flex items-center ${
                          product.stock === 0
                            ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                            : "bg-blue-600 text-white hover:bg-blue-700"
                        }`}
                      >
                        <svg
                          className="w-4 h-4 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                          />
                        </svg>
                        Agregar
                      </button>
                    </div>

                    {/* Control de cantidad en carrito */}
                    {inCart > 0 && (
                      <div className="mt-3 p-2 bg-blue-50 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-blue-700">
                            {inCart} {inCart === 1 ? "unidad" : "unidades"} en
                            el carrito
                          </span>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => removeFromCart(product.id)}
                              className="w-6 h-6 flex items-center justify-center bg-red-100 text-red-600 rounded hover:bg-red-200"
                            >
                              -
                            </button>
                            <button
                              onClick={() => addToCart(product.id)}
                              disabled={product.stock === 0}
                              className="w-6 h-6 flex items-center justify-center bg-green-100 text-green-600 rounded hover:bg-green-200 disabled:opacity-50"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          // Estado vacío
          <div className="text-center py-16">
            <svg
              className="mx-auto h-16 w-16 text-gray-400"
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
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              No se encontraron productos
            </h3>
            <p className="mt-2 text-gray-500">
              {searchTerm || selectedCategory !== "all"
                ? "Intenta con otros términos de búsqueda o categorías."
                : "Pronto agregaremos nuevos productos."}
            </p>
            {(searchTerm || selectedCategory !== "all") && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                }}
                className="mt-4 inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                Limpiar filtros
              </button>
            )}
          </div>
        )}
      </main>

      {/* Carrito lateral */}
      {isCartOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-20"
            onClick={() => setIsCartOpen(false)}
          />

          {/* Panel del carrito */}
          <div className="fixed inset-y-0 right-0 max-w-md w-full bg-white shadow-xl z-30 flex flex-col">
            {/* Header del carrito */}
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-800">Tu Carrito</h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <p className="text-gray-600 mt-1">
                {getCartItemCount()}{" "}
                {getCartItemCount() === 1 ? "producto" : "productos"} en el
                carrito
              </p>
            </div>

            {/* Lista de productos en el carrito */}
            <div className="flex-1 overflow-y-auto p-6">
              {Object.keys(cart).length === 0 ? (
                <div className="text-center py-12">
                  <svg
                    className="mx-auto h-16 w-16 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">
                    Carrito vacío
                  </h3>
                  <p className="mt-2 text-gray-500">
                    Agrega productos desde la tienda
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {Object.entries(cart).map(([productId, quantity]) => {
                    const product = products.find((p) => p.id === productId);
                    if (!product) return null;

                    return (
                      <div
                        key={productId}
                        className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg"
                      >
                        <img
                          src={
                            product.image || "https://via.placeholder.com/100"
                          }
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-800 truncate">
                            {product.name}
                          </h4>
                          <p className="text-sm text-gray-600">
                            ${product.price.toFixed(2)} c/u
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => removeFromCart(productId)}
                                className="w-6 h-6 flex items-center justify-center bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                              >
                                -
                              </button>
                              <span className="font-medium">{quantity}</span>
                              <button
                                onClick={() => addToCart(productId)}
                                disabled={product.stock === 0}
                                className="w-6 h-6 flex items-center justify-center bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50"
                              >
                                +
                              </button>
                            </div>
                            <span className="font-bold">
                              ${(product.price * quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer del carrito */}
            <div className="p-6 border-t bg-gray-50">
              <div className="space-y-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={clearCart}
                    disabled={Object.keys(cart).length === 0}
                    className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50"
                  >
                    Vaciar Carrito
                  </button>
                  <button
                    onClick={handleCheckout}
                    disabled={Object.keys(cart).length === 0}
                    className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                  >
                    Finalizar Compra
                  </button>
                </div>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Esta es una demostración. No se procesarán pagos reales.
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div>
              <h3 className="text-xl font-bold">Mi Tienda</h3>
              <p className="text-gray-400 mt-2">
                Tu tienda online de confianza
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <a
                href="/admin"
                className="px-4 py-2 bg-white text-gray-800 rounded-lg hover:bg-gray-100"
              >
                Acceder al Panel Admin
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
            <p>
              © {new Date().getFullYear()} Mi Tienda. Todos los derechos
              reservados.
            </p>
            <p className="mt-1 text-sm">
              Esta es una aplicación demo para propósitos educativos.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
