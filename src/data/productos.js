// Datos fijos de la tienda. No cambian mientras se usa la página,
// por eso son un archivo común y no un estado.

// Las fases tienen dos datos más: el número, que elige su estilo,
// y el tamaño, que explica la fase a quien no vio la serie.
export const categorias = [
  { id: 'fase-1', nombre: 'Fase 1', fase: 1, tamano: 'Simple' },
  { id: 'fase-2', nombre: 'Fase 2', fase: 2, tamano: 'Doble' },
  { id: 'fase-3', nombre: 'Fase 3', fase: 3, tamano: 'Triple' },
  { id: 'papas', nombre: 'Papas' },
  { id: 'bebidas', nombre: 'Bebidas' },
]

// Las hamburguesas tienen dos datos más que papas y bebidas:
// ingredientes (texto corto para la tarjeta) y medallones.
export const productos = [
  // ===== Fase 1 =====
  { id: 'gohan', nombre: 'Gohan', descripcion: 'Pan de papa, 1 medallón smash, doble feta de cheddar y porción de papas extra crunch.', precio: 12000, ingredientes: 'Pan de papa y doble feta de cheddar.', medallones: 1, categoriaId: 'fase-1', imagen: '/img/gohan.webp', disponible: true },
  { id: 'krillin', nombre: 'Krillin', descripcion: 'Pan artesano, 1 medallón smash, jamón, queso y porción de papas extra crunch.', precio: 12000, ingredientes: 'Pan artesano, jamón y queso.', medallones: 1, categoriaId: 'fase-1', imagen: '/img/krillin.webp', disponible: true },
  { id: 'vegeta', nombre: 'Vegeta', descripcion: 'Pan de papa, 1 medallón smash, cheddar, bacon y porción de papas extra crunch.', precio: 13000, ingredientes: 'Pan de papa, cheddar y bacon.', medallones: 1, categoriaId: 'fase-1', imagen: '/img/vegeta.webp', disponible: true },
  { id: 'broly', nombre: 'Broly', descripcion: 'Pan de semillas, 1 medallón smash, cheddar, bacon, lechuga, tomate, cebolla crispy y porción de papas extra crunch.', precio: 15000, ingredientes: 'Pan de semillas, cheddar, bacon, lechuga, tomate y cebolla crispy.', medallones: 1, categoriaId: 'fase-1', imagen: '/img/broly.webp', disponible: true },
  { id: 'freezer', nombre: 'Freezer', descripcion: 'Pan de queso, 1 medallón smash, cheddar, roquefort, rúcula, cebolla morada caramelizada y porción de papas extra crunch.', precio: 15000, ingredientes: 'Pan de queso, cheddar, roquefort, rúcula y cebolla morada caramelizada.', medallones: 1, categoriaId: 'fase-1', imagen: '/img/freezer.webp', disponible: true },

  // ===== Fase 2 =====
  { id: 'gohan-f2', nombre: 'Gohan Fase 2', descripcion: 'Pan de papa, 2 medallones smash, triple feta de cheddar y porción de papas extra crunch.', precio: 14000, ingredientes: 'Pan de papa y triple feta de cheddar.', medallones: 2, categoriaId: 'fase-2', imagen: '/img/gohan-f2.webp', disponible: true },
  { id: 'krillin-f2', nombre: 'Krillin Fase 2', descripcion: 'Pan artesano, 2 medallones smash, cheddar, jamón, queso y porción de papas extra crunch.', precio: 15000, ingredientes: 'Pan artesano, cheddar, jamón y queso.', medallones: 2, categoriaId: 'fase-2', imagen: '/img/krillin-f2.webp', disponible: true },
  { id: 'vegeta-f2', nombre: 'Vegeta Fase 2', descripcion: 'Pan de papa, 2 medallones smash, cheddar, bacon y doble porción de papas extra crunch.', precio: 16000, ingredientes: 'Pan de papa, cheddar, bacon y doble porción de papas.', medallones: 2, categoriaId: 'fase-2', imagen: '/img/vegeta-f2.webp', disponible: true },
  { id: 'goku-f2', nombre: 'Goku Fase 2', descripcion: 'Pan de papa, 2 medallones smash, cheddar y bacon, con baño de cheddar y chips de bacon por encima. Papas extra crunch con cheddar, bacon y verdeo.', precio: 18000, ingredientes: 'Pan de papa, baño de cheddar, bacon y papas con cheddar, bacon y verdeo.', medallones: 2, categoriaId: 'fase-2', imagen: '/img/goku-f2.webp', disponible: true },
  { id: 'broly-f2', nombre: 'Broly Fase 2', descripcion: 'Pan de semillas, 2 medallones smash, cheddar, bacon, lechuga, tomate, cebolla crispy y porción de papas extra crunch.', precio: 18000, ingredientes: 'Pan de semillas, cheddar, bacon, lechuga, tomate y cebolla crispy.', medallones: 2, categoriaId: 'fase-2', imagen: '/img/broly-f2.webp', disponible: true },
  { id: 'freezer-f2', nombre: 'Freezer Fase 2', descripcion: 'Pan de queso, 2 medallones smash, cheddar, roquefort, rúcula, cebolla morada caramelizada y porción de papas extra crunch.', precio: 18000, ingredientes: 'Pan de queso, cheddar, roquefort, rúcula y cebolla morada caramelizada.', medallones: 2, categoriaId: 'fase-2', imagen: '/img/freezer-f2.webp', disponible: true },

  // ===== Fase 3 =====
  { id: 'gohan-f3', nombre: 'Gohan Fase 3', descripcion: 'Pan de papa, 3 medallones smash, 5 fetas de cheddar y porción de papas extra crunch.', precio: 17000, ingredientes: 'Pan de papa y 5 fetas de cheddar.', medallones: 3, categoriaId: 'fase-3', imagen: '/img/gohan-f3.webp', disponible: true },
  { id: 'krillin-f3', nombre: 'Krillin Fase 3', descripcion: 'Pan de campo, 3 medallones smash, mozzarella, jamón cocido, una feta de cheddar y porción de papas extra crunch.', precio: 18000, ingredientes: 'Pan de campo, mozzarella, jamón cocido y cheddar.', medallones: 3, categoriaId: 'fase-3', imagen: '/img/krillin-f3.webp', disponible: true },
  { id: 'vegeta-f3', nombre: 'Vegeta Fase 3', descripcion: 'Pan de papa, 3 medallones smash, cheddar, bacon y porción de papas extra crunch.', precio: 18000, ingredientes: 'Pan de papa, cheddar y bacon.', medallones: 3, categoriaId: 'fase-3', imagen: '/img/vegeta-f3.webp', disponible: true },
  { id: 'goku-dios', nombre: 'Goku Nivel Dios', descripcion: 'Pan de papa, 3 medallones smash, cheddar y bacon, con baño de cheddar y chips de bacon por encima. Papas extra crunch con cheddar, bacon y verdeo.', precio: 20000, ingredientes: 'Pan de papa, baño de cheddar, bacon y papas con cheddar, bacon y verdeo.', medallones: 3, categoriaId: 'fase-3', imagen: '/img/goku-dios.webp', disponible: true },
  { id: 'broly-f3', nombre: 'Broly Fase 3', descripcion: 'Pan de semillas, 3 medallones smash, cheddar, bacon, lechuga, tomate, cebolla crispy y porción de papas extra crunch.', precio: 20000, ingredientes: 'Pan de semillas, cheddar, bacon, lechuga, tomate y cebolla crispy.', medallones: 3, categoriaId: 'fase-3', imagen: '/img/broly-f3.webp', disponible: true },
  { id: 'freezer-f3', nombre: 'Freezer Fase 3', descripcion: 'Pan de queso, 3 medallones smash, cheddar, roquefort, rúcula, cebolla morada caramelizada y porción de papas extra crunch.', precio: 23000, ingredientes: 'Pan de queso, cheddar, roquefort, rúcula y cebolla morada caramelizada.', medallones: 3, categoriaId: 'fase-3', imagen: '/img/freezer-f3.webp', disponible: true },

  // ===== Papas =====
  { id: 'papas-base', nombre: 'Papas Estado Base', descripcion: 'Porción abundante de papas extra crunch.', precio: 7000, categoriaId: 'papas', imagen: '/img/papas-base.webp', disponible: true },
  { id: 'papas-sayajin', nombre: 'Papas Sayajin', descripcion: 'Porción abundante de papas extra crunch con baño de cheddar.', precio: 8500, categoriaId: 'papas', imagen: '/img/papas-sayajin.webp', disponible: true },
  { id: 'papas-super', nombre: 'Papas Súper Sayajin', descripcion: 'Porción abundante de papas extra crunch con cheddar, bacon y verdeo.', precio: 10000, categoriaId: 'papas', imagen: '/img/papas-super.webp', disponible: true },

  // ===== Bebidas =====
  { id: 'coca', nombre: 'Coca Cola 500cc', descripcion: 'Botella de 500cc.', precio: 3000, categoriaId: 'bebidas', imagen: '/img/coca.webp', disponible: true },
  { id: 'sprite', nombre: 'Sprite 500cc', descripcion: 'Botella de 500cc.', precio: 3000, categoriaId: 'bebidas', imagen: '/img/sprite.webp', disponible: true },
  { id: 'fanta', nombre: 'Fanta 500cc', descripcion: 'Botella de 500cc.', precio: 3000, categoriaId: 'bebidas', imagen: '/img/fanta.webp', disponible: true },
  { id: 'agua', nombre: 'Agua mineral 500cc', descripcion: 'Botella de 500cc.', precio: 2000, categoriaId: 'bebidas', imagen: '/img/agua.webp', disponible: true },
  { id: 'brahma', nombre: 'Cerveza Brahma 473cc', descripcion: 'Lata de 473cc.', precio: 3000, categoriaId: 'bebidas', imagen: '/img/brahma.webp', disponible: true },
  { id: 'heineken', nombre: 'Cerveza Heineken 473cc', descripcion: 'Lata de 473cc.', precio: 4000, categoriaId: 'bebidas', imagen: '/img/heineken.webp', disponible: false },
]
