// ===== DATOS =====
const productos = [
  {
    id: 1,
    nombre: "Miel Pura 500ml",
    categoria: "miel-pura",
    precio: 45.99,
    emoji: "🍯",
    descripcion: "Miel 100% pura sin procesar",
  },
  {
    id: 2,
    nombre: "Miel Orgánica 750ml",
    categoria: "miel-pura",
    precio: 67.99,
    emoji: "🍯",
    descripcion: "Miel orgánica certificada",
  },
  {
    id: 3,
    nombre: "Miel con Propóleo",
    categoria: "miel-especial",
    precio: 56.99,
    emoji: "🍯",
    descripcion: "Miel enriquecida con propóleo",
  },
  {
    id: 4,
    nombre: "Miel con Jengibre",
    categoria: "miel-especial",
    precio: 59.99,
    emoji: "🍯",
    descripcion: "Miel con jengibre natural",
  },
  { id: 5, nombre: "Jalea Real", categoria: "derivados", precio: 89.99, emoji: "👑", descripcion: "Jalea real pura" },
  {
    id: 6,
    nombre: "Polen de Abeja",
    categoria: "derivados",
    precio: 69.99,
    emoji: "✨",
    descripcion: "Polen fresco de abeja",
  },
]

const pedidosDemo = [
  {
    id: "PED-001",
    fecha: "2024-10-20",
    estado: "entregado",
    items: [{ nombre: "Miel Pura 500ml", cantidad: 2, precio: 45.99 }],
  },
  {
    id: "PED-002",
    fecha: "2024-10-22",
    estado: "en-transito",
    items: [{ nombre: "Miel Orgánica 750ml", cantidad: 1, precio: 67.99 }],
  },
  {
    id: "PED-003",
    fecha: "2024-10-25",
    estado: "preparando",
    items: [{ nombre: "Jalea Real", cantidad: 1, precio: 89.99 }],
  },
]

const ventasDemo = [
  { id: "PED-001", cliente: "Juan García", monto: "S/ 91.98", fecha: "2024-10-20", estado: "Entregado" },
  { id: "PED-002", cliente: "María López", monto: "S/ 67.99", fecha: "2024-10-22", estado: "En Tránsito" },
  { id: "PED-003", cliente: "Carlos Rodríguez", monto: "S/ 89.99", fecha: "2024-10-25", estado: "Preparando" },
]

const clientesDemo = [
  { nombre: "Juan García", email: "juan@email.com", telefono: "555-0001", pedidos: 5, gasto: "S/ 459.95" },
  { nombre: "María López", email: "maria@email.com", telefono: "555-0002", pedidos: 3, gasto: "S/ 203.97" },
  { nombre: "Carlos Rodríguez", email: "carlos@email.com", telefono: "555-0003", pedidos: 8, gasto: "S/ 719.92" },
]

const productosAdminDemo = [
  { nombre: "Miel Pura 500ml", categoria: "Miel Pura", precio: "S/ 45.99", stock: 150, ventas: 245 },
  { nombre: "Miel Orgánica 750ml", categoria: "Miel Pura", precio: "S/ 67.99", stock: 89, ventas: 178 },
  { nombre: "Jalea Real", categoria: "Derivados", precio: "S/ 89.99", stock: 45, ventas: 92 },
]

let carrito = JSON.parse(localStorage.getItem("carrito")) || []
let productoSeleccionado = null

// ===== CARRITO =====
function actualizarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito))
  actualizarContadorCarrito()
}

function actualizarContadorCarrito() {
  const contador = carrito.reduce((total, item) => total + item.cantidad, 0)
  document.querySelectorAll(".cart-count").forEach((el) => {
    el.textContent = contador
  })
}

function agregarAlCarrito() {
  const cantidad = Number.parseInt(document.getElementById("cantidadProducto").value)
  const item = {
    ...productoSeleccionado,
    cantidad: cantidad,
  }

  const existe = carrito.find((p) => p.id === item.id)
  if (existe) {
    existe.cantidad += cantidad
  } else {
    carrito.push(item)
  }

  actualizarCarrito()
  cerrarModalProducto()
  alert("Producto agregado al carrito")
}

function incrementarCantidad() {
  const input = document.getElementById("cantidadProducto")
  input.value = Number.parseInt(input.value) + 1
}

function decrementarCantidad() {
  const input = document.getElementById("cantidadProducto")
  if (Number.parseInt(input.value) > 1) {
    input.value = Number.parseInt(input.value) - 1
  }
}

// ===== PRODUCTOS =====
function mostrarProductos(filtro = "todos") {
  const grid = document.getElementById("productosGrid")
  if (!grid) return

  const productosFiltrados = filtro === "todos" ? productos : productos.filter((p) => p.categoria === filtro)

  grid.innerHTML = productosFiltrados
    .map(
      (producto) => `
        <div class="product-card" onclick="abrirModalProducto(${producto.id})">
            <div class="product-image">${producto.emoji}</div>
            <div class="product-info">
                <div class="product-name">${producto.nombre}</div>
                <div class="product-description">${producto.descripcion}</div>
                <div class="product-price">${formatPrice(producto.precio)}</div>
                <button class="btn btn-primary">Ver Detalles</button>
            </div>
        </div>
    `,
    )
    .join("")
}

function filtrarProductos(categoria) {
  document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"))
  event.target.classList.add("active")
  mostrarProductos(categoria)
}

function abrirModalProducto(id) {
  productoSeleccionado = productos.find((p) => p.id === id)
  document.getElementById("modalNombre").textContent = productoSeleccionado.nombre
  document.getElementById("modalDescripcion").textContent = productoSeleccionado.descripcion
  document.getElementById("modalPrecio").textContent = formatPrice(productoSeleccionado.precio)
  document.getElementById("modalImg").textContent = productoSeleccionado.emoji
  document.getElementById("cantidadProducto").value = 1
  document.getElementById("productoModal").style.display = "block"
}

function cerrarModalProducto() {
  document.getElementById("productoModal").style.display = "none"
}

// ===== CARRITO PAGE =====
function mostrarCarrito() {
  const cartItems = document.getElementById("cartItems")
  if (!cartItems) return

  if (carrito.length === 0) {
    cartItems.innerHTML = '<div class="cart-empty"><p>Tu carrito está vacío</p></div>'
    document.querySelector(".cart-summary").style.display = "none"
    return
  }

  cartItems.innerHTML = carrito
    .map(
      (item, index) => `
        <div class="cart-item">
            <div class="cart-item-image">${item.emoji}</div>
            <div class="cart-item-details">
                <h3>${item.nombre}</h3>
                <p>${formatPrice(item.precio)} c/u</p>
            </div>
            <div class="cart-item-actions">
                <button onclick="cambiarCantidad(${index}, -1)">-</button>
                <input type="number" value="${item.cantidad}" readonly>
                <button onclick="cambiarCantidad(${index}, 1)">+</button>
                <button class="cart-item-remove" onclick="eliminarDelCarrito(${index})">Eliminar</button>
            </div>
        </div>
    `,
    )
    .join("")

  actualizarResumenCarrito()
}

function cambiarCantidad(index, cambio) {
  carrito[index].cantidad += cambio
  if (carrito[index].cantidad <= 0) {
    carrito.splice(index, 1)
  }
  actualizarCarrito()
  mostrarCarrito()
}

function eliminarDelCarrito(index) {
  carrito.splice(index, 1)
  actualizarCarrito()
  mostrarCarrito()
}

function actualizarResumenCarrito() {
  const subtotal = carrito.reduce((total, item) => total + item.precio * item.cantidad, 0)
  const envio = 18
  const impuestos = subtotal * 0.18
  const total = subtotal + envio + impuestos

  document.getElementById("subtotal").textContent = formatPrice(subtotal)
  document.getElementById("envio").textContent = formatPrice(envio)
  document.getElementById("impuestos").textContent = formatPrice(impuestos)
  document.getElementById("total").textContent = formatPrice(total)
}

function procederCheckout() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío")
    return
  }
  document.getElementById("checkoutModal").style.display = "block"
}

function cerrarCheckout() {
  document.getElementById("checkoutModal").style.display = "none"
}

function completarPedido(event) {
  event.preventDefault()
  alert(
    "Pedido completado exitosamente. Número de pedido: PED-" +
      Math.floor(Math.random() * 1000)
        .toString()
        .padStart(3, "0"),
  )
  carrito = []
  actualizarCarrito()
  cerrarCheckout()
  mostrarCarrito()
}

// ===== SEGUIMIENTO =====
function buscarPedido() {
  const numero = document.getElementById("trackingInput").value.toUpperCase()
  const pedido = pedidosDemo.find((p) => p.id === numero)

  if (pedido) {
    document.getElementById("orderNumber").textContent = pedido.id
    document.getElementById("orderDate").textContent = pedido.fecha
    document.getElementById("orderStatus").textContent = pedido.estado.toUpperCase()

    const estados = { preparando: "warning", "en-transito": "warning", entregado: "success" }
    document.getElementById("orderStatus").style.background =
      estados[pedido.estado] === "success" ? "var(--success)" : "var(--warning)"

    document.getElementById("orderItemsList").innerHTML = pedido.items
      .map(
        (item) => `
            <div class="order-item-row">
                <span>${item.nombre} x${item.cantidad}</span>
                <span>${formatPrice(item.precio * item.cantidad)}</span>
            </div>
        `,
      )
      .join("")

    actualizarTimeline(pedido.estado)
    document.getElementById("trackingResult").style.display = "block"
    document.getElementById("trackingEmpty").style.display = "none"
  } else {
    alert("Pedido no encontrado")
  }
}

function actualizarTimeline(estado) {
  const items = document.querySelectorAll(".timeline-item")
  items.forEach((item) => {
    item.classList.remove("active", "completed")
  })

  if (estado === "preparando") {
    items[1].classList.add("active")
    items[0].classList.add("completed")
  } else if (estado === "en-transito") {
    items[2].classList.add("active")
    items[0].classList.add("completed")
    items[1].classList.add("completed")
  } else if (estado === "entregado") {
    items.forEach((item) => item.classList.add("completed"))
  }
}

// ===== ADMIN LOGIN =====
function mostrarLoginAdmin() {
  document.getElementById("loginModal").style.display = "block"
}

function cerrarLoginAdmin() {
  document.getElementById("loginModal").style.display = "none"
}

function loginAdmin(event) {
  event.preventDefault()
  const usuario = document.getElementById("adminUser").value
  const password = document.getElementById("adminPass").value

  if (usuario === "admin" && password === "admin") {
    localStorage.setItem("adminLogged", "true")
    const currentPath = window.location.pathname
    const isInPages = currentPath.includes("/pages/")
    const redirectPath = isInPages ? "admin-dashboard.html" : "pages/admin-dashboard.html"
    window.location.href = redirectPath
  } else {
    alert("Usuario o contraseña incorrectos")
  }
}

function loginAdminForm(event) {
  event.preventDefault()
  const usuario = document.getElementById("loginUser").value
  const password = document.getElementById("loginPass").value

  if (usuario === "admin" && password === "admin") {
    localStorage.setItem("adminLogged", "true")
    window.location.href = "admin-dashboard.html"
  } else {
    alert("Usuario o contraseña incorrectos")
  }
}

// ===== ADMIN DASHBOARD =====
function verificarAdmin() {
  if (!localStorage.getItem("adminLogged")) {
    window.location.href = "../pages/admin-login.html"
  }
}

function cambiarTab(tab) {
  document.querySelectorAll(".tab-content").forEach((el) => el.classList.remove("active"))
  document.querySelectorAll(".nav-item").forEach((el) => el.classList.remove("active"))

  document.getElementById(tab).classList.add("active")
  event.target.closest(".nav-item").classList.add("active")

  const titulos = {
    dashboard: "Dashboard",
    ventas: "Gestión de Ventas",
    clientes: "Gestión de Clientes",
    productos: "Gestión de Productos",
    marketing: "Marketing y Promociones",
    reportes: "Reportes",
  }
  document.getElementById("pageTitle").textContent = titulos[tab]

  if (tab === "ventas") llenarTablaVentas()
  if (tab === "clientes") llenarTablaClientes()
  if (tab === "productos") llenarTablaProductos()
  if (tab === "marketing") llenarMarketing()
}

function llenarTablaVentas() {
  const tabla = document.getElementById("ventasTable")
  if (!tabla) return
  tabla.innerHTML = ventasDemo
    .map(
      (venta) => `
        <tr>
            <td>${venta.id}</td>
            <td>${venta.cliente}</td>
            <td>${venta.monto}</td>
            <td>${venta.fecha}</td>
            <td><span class="status-badge">${venta.estado}</span></td>
            <td><button class="btn btn-secondary">Ver</button></td>
        </tr>
    `,
    )
    .join("")
}

function llenarTablaClientes() {
  const tabla = document.getElementById("clientesTable")
  if (!tabla) return
  tabla.innerHTML = clientesDemo
    .map(
      (cliente) => `
        <tr>
            <td>${cliente.nombre}</td>
            <td>${cliente.email}</td>
            <td>${cliente.telefono}</td>
            <td>${cliente.pedidos}</td>
            <td>${cliente.gasto}</td>
            <td><button class="btn btn-secondary">Ver</button></td>
        </tr>
    `,
    )
    .join("")
}

function llenarTablaProductos() {
  const tabla = document.getElementById("productosTable")
  if (!tabla) return
  tabla.innerHTML = productosAdminDemo
    .map(
      (producto) => `
        <tr>
            <td>${producto.nombre}</td>
            <td>${producto.categoria}</td>
            <td>${producto.precio}</td>
            <td>${producto.stock}</td>
            <td>${producto.ventas}</td>
            <td><button class="btn btn-secondary">Editar</button></td>
        </tr>
    `,
    )
    .join("")
}

function llenarMarketing() {
  const promociones = document.getElementById("promocionesActivas")
  const campanas = document.getElementById("campanasEmail")

  if (promociones) {
    promociones.innerHTML = `
            <div class="promo-item">
                <h4>Descuento por Volumen -20%</h4>
                <p>Válido hasta: 2024-11-30</p>
            </div>
            <div class="promo-item">
                <h4>Pack Familiar -15%</h4>
                <p>Válido hasta: 2024-11-15</p>
            </div>
        `
  }

  if (campanas) {
    campanas.innerHTML = `
            <div class="campaign-item">
                <h4>Newsletter Semanal</h4>
                <p>Suscriptores: 450</p>
            </div>
            <div class="campaign-item">
                <h4>Promoción Flash</h4>
                <p>Enviados: 1,200</p>
            </div>
        `
  }
}

function logout() {
  localStorage.removeItem("adminLogged")
  window.location.href = "../index.html"
}

function exportarVentas() {
  alert("Exportando datos de ventas...")
}

function agregarProducto() {
  alert("Abriendo formulario para agregar producto")
}

function crearPromocion() {
  alert("Abriendo formulario para crear promoción")
}

function generarReporte() {
  alert("Generando reporte...")
}

// ===== NEWSLETTER =====
function suscribirNewsletter(event) {
  event.preventDefault()
  alert("¡Gracias por suscribirte!")
  event.target.reset()
}

// ===== MODAL CERRAR =====
window.onclick = (event) => {
  const loginModal = document.getElementById("loginModal")
  const productoModal = document.getElementById("productoModal")
  const checkoutModal = document.getElementById("checkoutModal")

  if (event.target === loginModal) loginModal.style.display = "none"
  if (event.target === productoModal) productoModal.style.display = "none"
  if (event.target === checkoutModal) checkoutModal.style.display = "none"
}

// ===== INICIALIZACIÓN =====
document.addEventListener("DOMContentLoaded", () => {
  actualizarContadorCarrito()

  if (document.getElementById("productosGrid")) {
    mostrarProductos()
  }

  if (document.getElementById("cartItems")) {
    mostrarCarrito()
  }

  if (document.body.classList.contains("admin-page")) {
    verificarAdmin()
    llenarTablaVentas()
  }
})

const formatPrice = (price) => {
  return `S/ ${price.toFixed(2)}`
}
