# Bolivia Fitness Oficial — Tienda Online E-Commerce de Alto Rendimiento

Plataforma e-commerce moderna, rápida y responsiva orientada a la máxima conversión para la marca **"Bolivia Fitness Oficial"**, inspirada en la estética visual deportiva de vanguardia con **Dark Mode predominante (#070709, #141414)**, acentos en **Rojo Intenso (#E61919 / #D90429)**, tipografía geométrica atlética (**Montserrat 900 & Inter**) y componentes con efecto **Glassmorphism**.

---

## 🚀 Cómo Ejecutar la Tienda

Tienes 3 formas muy sencillas de abrir la tienda:

### Opción 1: Directo en tu navegador (Recomendada)
Haz doble clic en el archivo `index.html` ubicado en la carpeta del proyecto. Se abrirá de inmediato en Chrome, Edge o Firefox con todas sus funciones activas.

### Opción 2: Mediante el ejecutable local
Haz doble clic en `start-server.bat`. Iniciará un servidor HTTP local en `http://localhost:3000`.

### Opción 3: Vía Terminal / Node.js
```bash
node server.js
```
Abre en tu navegador: [http://localhost:3000](http://localhost:3000)

---

## 📋 Estructura y Módulos Implementados

### 1. Header Fijo (Navbar)
- **Logotipo Oficial Bolivia Fitness** en vector SVG con escudo, barra olímpica, flama y colores oficiales.
- Menú de navegación anclado: *Inicio | Suplementos | Combos Oficiales | Merchandising | Asesoría (Test) | Mayoristas Santa Cruz*.
- **Buscador predictivo en tiempo real** con filtrado instantáneo por nombre, categoría o beneficio.
- **Modal de cuenta de atleta** (iniciar sesión / registro).
- **Slide-over Cart (Carrito lateral)** con contador dinámico, barra de progreso para **Envío Gratis en Santa Cruz** (a partir de Bs. 350) y stepper de cantidades.

### 2. Sección 1 — Hero Banner
- Fondo de alto impacto con atleta de élite en ambiente oscuro con iluminación de contorno rojo carmesí (`hero_athlete.svg`).
- Titular H1: *"POTENCIA TU RENDIMIENTO AL MÁXIMO NIVEL"*.
- Subtítulo oficial orientado a Bolivia.
- Botones CTA: *"Explorar Suplementos"* y *"Mayoristas Santa Cruz"*.
- Píldoras flotantes con estado en tiempo real (Despacho hoy en 2-4 hrs en Santa Cruz, QR Simple, +18.500 atletas).
- Showcase interactivo del **Pack Volumen & Fuerza Extrema**.

### 3. Sección 2 — Encuesta Interactiva ("Asesor Fitness Express")
- Módulo interactivo de 3 pasos con **barra de progreso roja**:
  1. **Objetivo:** Hipertrofia y fuerza / Definición y pérdida de grasa / Rendimiento y energía / Recuperación diaria.
  2. **Nivel:** Principiante / Intermedio / Avanzado.
  3. **Tolerancia a estimulantes:** Alta (entreno de día) / Baja o sin cafeína (entreno nocturno).
- Genera una **tarjeta personalizada con el combo o suplemento exacto**, fundamentación fisiológica de la recomendación y botón para agregar el pack directamente al carrito.

### 4. Sección 3 — Combos Oficiales Bolivia Fitness
Grid con etiquetas rojas de ahorro y regalos oficiales:
- **Pack Volumen & Fuerza Extrema:** 100% Pure Whey (5 lbs) + Creatina Creapure® (300g) + Shaker Oficial BF Gratis (Ahorro Bs. 90).
- **Pack Definición & Corte Total:** Iso Whey Hydro Zero (4.5 lbs) + Quemador Ripper Pro + Polera Oficial BF Dry-Fit (Ahorro Bs. 120).
- **Pack Rendimiento & Energía Máxima:** Pre-Entreno NitroX (30 serv) + Creatina Micronizada (300g) + Shaker Oficial BF (Ahorro Bs. 70).
- **Pack Embajador Bolivia Fitness:** Whey + NitroX + Polera + Gorra Snapback Pro + Shaker (Ahorro Bs. 170).

### 5. Sección 4 — Catálogo de Suplementos con Fichas Técnicas
- Filtros por pestañas: *Todos | Proteínas | Creatinas | Pre-entrenos | Quemadores de Grasa*.
- Tarjetas con hover glow rojo, precios en Bolivianos (Bs.) y viñetas de beneficios clave.
- **Modal de Detalle de Producto con 3 Pestañas:**
  1. *Beneficios Principales:* Síntesis proteica, reposición de ATP, vasodilatación, etc.
  2. *Modo de Uso:* Dosificaciones y momentos clave del día.
  3. *Tabla Nutricional:* Calorías, proteínas, aminoácidos, cafeína y porciones.

### 6. Sección 5 — Merchandising Oficial ("Viste la Marca")
- Colección oficial de 3 productos estrella:
  1. **Polera Oficial Dry-Fit Pro (Bs. 140):** Con selector de tallas S, M, L, XL y modal de Guía de Medidas.
  2. **Gorra Snapback Pro Bolivia Fitness (Bs. 110):** Con bordado 3D de alta densidad, visera curva y ajuste regulable Snapback.
  3. **Shaker Pro 700ml Bolivia Fitness (Bs. 60):** Negro mate libre de BPA con esfera mezcladora de acero quirúrgico.
- **Diseño de 3 columnas centrado y simétrico**, con tarjetas alineadas sin desbordes.

### 7. Sección 6 — Canal Exclusivo Mayoristas (Santa Cruz, Bolivia)
- Insignia destacada: `DISTRIBUIDORES Y GIMNASIOS — EXCLUSIVO SANTA CRUZ, BOLIVIA`.
- Descuentos por volumen de hasta 38%, entregas el mismo día en los 8 anillos de Santa Cruz de la Sierra o retiro en Parque Industrial Mz. 12.
- Despacho diario a provincias cruceñas: Montero, Warnes, Mineros, Portachuelo, Camiri, San Ignacio de Velasco.
- Formulario de registro B2B que genera un enlace preformateado directo con el asesor comercial de WhatsApp.

### 8. Sección 7 — Checkout, Tarifas y Pasarelas de Pago
- **Cálculo Automático de Envíos:**
  - Minoristas Santa Cruz: Centro y 1er-4to Anillo (Bs. 15 o GRATIS > Bs. 350), 5to-8vo Anillo / Plan 3000 (Bs. 20), Periferia (Bs. 25).
  - Despacho Nacional: La Paz, Cochabamba, Sucre, Tarija, Oruro, Potosí, Beni, Pando (Bs. 35 - 40).
  - Mayoristas: Retiro en almacén Parque Industrial (Bs. 0), Despacho camioneta anillos SCZ (Bs. 30), Despacho provincias SCZ (Bs. 45).
- **Métodos de Pago:**
  1. **Código QR Bancario (Simple / Interoperable Bolivia):** Generación dinámica en Canvas con temporizador regresivo de 10 minutos, monto exacto en Bs., botón para **Descargar QR en imagen PNG** para subir desde la app bancaria del celular (GanaMóvil, BCP, BNB, Banco Unión, Mercantil, Fassil) y verificación simulada con modal de orden confirmada.
  2. **Tarjetas de Débito y Crédito (Visa / Mastercard):** Vista previa de tarjeta bancaria interactiva, auto-formateo en vivo de los 16 dígitos, fecha de expiración y código de seguridad CVV con encriptación segura.

### 9. Sección 8 — Barra de Confianza & Footer
- Garantías: 100% Originales, Envíos en el día, Pagos QR Simple y Asesoría Personalizada.
- Footer con ubicación física en Santa Cruz de la Sierra (Showroom Equipetrol y Almacén Central Parque Industrial), horarios de atención, teléfonos y redes sociales.
