# Manual de Fragmentos GTD

Los fragmentos GTD fueron diseñados como componentes reutilizables para construir páginas en Liferay de forma simple, consistente y eficiente.

Cada fragmento permite editar contenido directamente desde la página, usando campos visuales y configuraciones claras. Esto facilita que los equipos de contenido puedan crear nuevas secciones sin depender de desarrollo para cada ajuste.

Además, los fragmentos están pensados para mantener una buena accesibilidad, una estructura HTML ordenada y un buen rendimiento, evitando componentes pesados o código innecesario.

## Banner

El fragmento **Banner** permite crear una sección destacada con imagen, texto y llamado a la acción.

Es útil para destacar productos, promociones, beneficios o mensajes principales dentro de una página.

### Contenido editable

- Imagen principal.
- Título.
- Subtítulo o texto descriptivo.
- Botón o enlace de acción.

### Configuraciones disponibles

- **Invertir diseño**: permite cambiar el orden visual, dejando el texto a la izquierda y la imagen a la derecha.
- **Dropzone**: reemplaza el contenido predeterminado por una zona flexible donde se pueden arrastrar otros fragmentos.

### Uso recomendado

Usar este fragmento en secciones principales o bloques destacados donde se necesite combinar contenido visual con un mensaje comercial claro.

## Card Básico

El fragmento **Card Básico** permite mostrar información resumida en formato de tarjeta.

Es ideal para accesos rápidos, beneficios, servicios, categorías o acciones frecuentes.

### Contenido editable

- Ícono o imagen.
- Título.
- Subtítulo, cuando se usa la versión alternativa.
- Descripción, cuando se usa la versión normal.
- Texto o enlace de acción.

### Configuraciones disponibles

- **Versión alternativa**: cambia la estructura visual de la tarjeta para una presentación más compacta.
- **Dark Mode**: permite aplicar modo oscuro a la tarjeta. Puede activarse siempre, solo en mobile o desactivarse.
- **¿Está dentro de un enlace?**: se usa cuando toda la tarjeta ya está contenida dentro de un enlace externo. En ese caso, el texto de acción se muestra como texto simple para evitar enlaces anidados.

### Uso recomendado

Usar este fragmento para construir grillas de servicios, accesos destacados o bloques de navegación visual.

## Custom Button

El fragmento **Custom Button** permite agregar un botón visual consistente con el diseño del sitio.

Es útil para llamados a la acción como "Ver más", "Contratar", "Conocer planes" o "Ir al servicio".

### Contenido editable

- Texto y enlace del botón.

### Configuraciones disponibles

- **Dark Mode**: aplica una versión oscura del botón.
- **Tamaño completo**: hace que el botón ocupe todo el ancho disponible.

### Uso recomendado

Usar este fragmento cuando se necesite una acción clara y destacada dentro de una sección, banner, tarjeta o contenido editorial.

## Custom Grid

El fragmento **Custom Grid** permite crear estructuras de columnas reutilizables.

Sirve como contenedor para organizar otros fragmentos dentro de una grilla flexible.

### Contenido editable

- No tiene contenido propio.
- Permite arrastrar otros fragmentos dentro de cada columna.

### Configuraciones disponibles

- **Espaciado**: activa o desactiva separación entre columnas.
- **Número de columnas**: permite elegir entre 1 y 8 columnas.
- **Tamaño de columna**: define desde qué tamaño de pantalla se aplica la distribución de columnas en desktop.
- **Tamaño de columna (solo móvil)**: permite controlar el comportamiento de columnas en dispositivos móviles.
- **Estirar verticalmente**: hace que las columnas y su contenido puedan ocupar la misma altura.

### Uso recomendado

Usar este fragmento para ordenar cards, botones, banners u otros contenidos en columnas, manteniendo una estructura responsive y fácil de administrar.

## Heading

El fragmento **Heading** permite agregar títulos editables con control sobre su jerarquía visual y semántica.

Es útil para ordenar el contenido de una página con encabezados claros y accesibles.

### Contenido editable

- Texto del título.

### Configuraciones disponibles

- **Tag**: permite elegir la etiqueta del encabezado, desde H2 hasta H6.
- **Tamaño de fuente**: permite elegir el tamaño del título en desktop.
- **Peso de fuente**: permite definir el grosor del texto.
- **Tamaño de fuente (solo móvil)**: permite ajustar el tamaño específicamente para mobile.
- **Peso de fuente (solo móvil)**: permite ajustar el grosor específicamente para mobile.
- **Color**: permite aplicar colores de texto predefinidos.

### Uso recomendado

Usar este fragmento para títulos de secciones, subtítulos importantes o encabezados internos, manteniendo una jerarquía clara para usuarios y buscadores.

## Paragraph

El fragmento **Paragraph** permite agregar bloques de texto enriquecido.

Es útil para descripciones, bajadas, textos informativos o contenido editorial.

### Contenido editable

- Texto del párrafo, con edición enriquecida.

### Configuraciones disponibles

- **Font Size**: permite definir el tamaño del texto en desktop.
- **Font Weight**: permite definir el peso o grosor del texto.
- **Font Size (mobile only)**: permite ajustar el tamaño solo en mobile.
- **Font Weight (mobile only)**: permite ajustar el peso solo en mobile.
- **Color**: permite aplicar colores de texto predefinidos.

### Uso recomendado

Usar este fragmento para textos descriptivos dentro de secciones, banners, cards o páginas informativas.

## Modal

El fragmento **Modal** permite crear ventanas emergentes reutilizables. Está pensado para separar el accionador del contenido, usando el mismo fragmento con diferentes modos.

Esto permite construir una experiencia flexible: un fragmento puede actuar como enlace o área clickeable, y otro fragmento puede contener el contenido que se abrirá en el modal.

### Contenido editable

- En modo contenido: título del modal y zona para arrastrar otros fragmentos.
- En modo accionador: texto o contenido que abre el modal.

### Configuraciones disponibles

- **ID único**: identifica qué accionador abre qué modal. Se debe usar el mismo valor en el modo accionador y en el modo contenido.
- **Modo**: permite elegir entre **Accionador** y **Contenido**.
- **Modo de accionador**: permite elegir cómo se activa el modal.
- **Ocultar título**: oculta el título del modal cuando se usa el modo contenido.

### Modos disponibles

- **Accionador**: funciona como elemento que abre el modal.
- **Contenido**: contiene el cuerpo del modal y permanece visible en modo edición para que pueda ser administrado fácilmente.

### Modos de accionador

- **Dropzone**: permite que toda un área editable funcione como accionador del modal.
- **Enlace**: muestra un enlace editable que abre el modal.

### Uso recomendado

Usar este fragmento para información complementaria, formularios, mensajes legales, detalles de productos o contenidos que no deben ocupar espacio permanente en la página.

Para que funcione correctamente, el fragmento en modo accionador y el fragmento en modo contenido deben compartir el mismo **ID único**.
