# Smashing Buu en React

Trabajo Final de Frontend, Diplomatura en Desarrollo Full Stack (UTN).

**Página publicada:** https://tp-final-frontend-smashing-buu-reac.vercel.app

<p>
  <img src="docs/menu-computadora.webp" alt="Menú en la computadora, con cuatro hamburguesas por fila" width="580">
  <img src="docs/ventana-celular.webp" alt="Ventana para elegir fase y cantidad en el celular" width="170">
</p>

## Desafío elegido

Una tienda de hamburguesas para ver el menú y armar un pedido desde el celular o la computadora. Permite:

- ver los 26 productos, filtrarlos por categoría y buscarlos por nombre, ingrediente o fase;
- entrar al detalle de cada producto, que tiene su propia dirección;
- agregar productos al carrito, elegir la fase de cada hamburguesa, cambiar cantidades y quitarlos;
- completar el formulario con validación y ver el ticket del pedido confirmado.

El pedido no se envía a ningún local: la confirmación es solo una pantalla. El carrito se vacía al recargar la página.

## Librerías usadas

- **React:** para armar la página con componentes, estados y contextos.
- **Vite:** para crear el proyecto, probarlo y generar la versión que se publica.
- **react-router:** para las rutas, el producto de la dirección (`useParams`) y los filtros (`useSearchParams`).
- **react-icons:** para los íconos.

## Cómo está organizado

| Carpeta en `src` | Qué hay | Ejemplo |
|---|---|---|
| `Screens` | Una pantalla por ruta | `MenuScreen` |
| `Components` | Partes de la pantalla, cada una con su CSS | `ProductCard` |
| `Context` | Datos compartidos entre componentes | `CartContext` |
| `hooks` | Lógica con estado o efectos | `useCart` |
| `utils` | Funciones comunes: reciben datos y devuelven un resultado | `formatearPrecio` |
| `data` | Los productos y las categorías | `productos.js` |

Cada archivo exporta lo que ofrece y los demás lo importan:

```js
import ProductCard from '../ProductCard/ProductCard' // export default: sin llaves
import { formatearPrecio } from '../../utils/formatearPrecio' // export con nombre: con llaves
```

## Cómo funciona

### Rutas

`main.jsx` envuelve la aplicación con `BrowserRouter` y con el contexto del carrito. `App.jsx` muestra siempre el encabezado y el pie, y en el medio elige la pantalla según la dirección:

| Dirección | Pantalla |
|---|---|
| `/` | `MenuScreen`: portada, buscador y productos |
| `/producto/:producto_id` | `ProductDetailScreen`: un producto |
| `/pedido` | `OrderScreen`: carrito y formulario |
| `/pedido/confirmado` | `ConfirmationScreen`: ticket |
| cualquier otra | `NotFoundScreen`: página no encontrada |

La categoría y la búsqueda también están en la dirección, por ejemplo `/?categoria=papas`. Por eso se mantienen al recargar y se pueden compartir.

### Contextos

- **`CartContext`** envuelve toda la aplicación, porque el carrito se usa en el encabezado, las tarjetas y el pedido. Sin contexto habría que pasarlo por props a través de componentes que no lo usan.
- **`ProductDetailContext`** envuelve solo la ruta del detalle. Lee el `id` de la dirección, busca el producto y lo comparte con esa pantalla.

### Hooks propios

- **`useCart`:** guarda el carrito y tiene las funciones para agregar, cambiar y quitar. Guarda solo el `id` y la cantidad de cada producto; el total se calcula.
- **`useOrderForm`:** guarda lo que se escribe en el formulario y, al enviarlo, revisa los datos.
- **`useScrollToTop`** y **`useScrollToMenu`:** ubican la página al cambiar de pantalla o de categoría.

### Utils

- **`filtrarProductos`:** devuelve los productos que coinciden con la categoría y la búsqueda.
- **`buscarFases`:** devuelve la hamburguesa elegida y las fases a las que puede subir.
- **`formatearPrecio`:** convierte `12000` en `$ 12.000`.
- **`validarPedido`** (en `validations.js`): devuelve los errores del formulario.

### Recorrido de un dato: agregar una hamburguesa

```mermaid
flowchart TD
    A["ProductCard: se toca Agregar"] --> B["ProductModal: se elige fase y cantidad"]
    B -->|"agregarProducto(id, cantidad)"| C["CartContext"]
    C --> D["useCart: crea un carrito nuevo y recalcula el total"]
    D --> E["Header: cantidad"]
    D --> F["AddedNotice: aviso"]
    D --> G["OrderScreen: productos y total"]
```

1. La tarjeta recibe el producto por props y abre la ventana.
2. La ventana guarda la fase y la cantidad en su propio estado, porque nadie más las necesita.
3. Al confirmar, llama a `agregarProducto`, que lee del contexto.
4. `useCart` crea una lista nueva, sin modificar la anterior. Al cambiar el estado, React vuelve a dibujar los componentes que leen el contexto.

Las papas y las bebidas no tienen fases: se agregan directo, sin la ventana.

## Dificultades

- **Fotos de distinto formato:** las hamburguesas son horizontales y las bebidas, verticales. Todas ocupan el mismo espacio con `aspect-ratio`; las hamburguesas lo llenan con `object-fit: cover` y las bebidas se ven enteras con `contain`.
- **Categorías en el celular:** no entraban al lado del logo y del pedido. Probé un menú desplegable, pero las escondía. Quedaron a la vista en un segundo renglón, con nombres cortos.

## Mejoras a futuro

- Guardar el carrito en `localStorage`, para que no se pierda al recargar.
- Enviar el pedido a un servidor, que calcule el total y controle el stock.
- Traer los productos de una base de datos, en lugar de un archivo.

## Cómo ejecutarlo

```bash
npm install
npm run dev
```
