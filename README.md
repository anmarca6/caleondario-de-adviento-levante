# 🐸🎄 Calendario de Adviento Digital - Levante UD

Una aplicación web interactiva para celebrar la cuenta atrás hacia la Navidad con el espíritu granota del Levante UD.

![Levante UD](https://img.shields.io/badge/Levante-UD-blue?style=for-the-badge)
![Made with Love](https://img.shields.io/badge/Made%20with-❤️%20Granota-green?style=for-the-badge)

## ✨ Características

- 🎁 **24 puertas interactivas** (1-24 de diciembre)
- 🔒 **Bloqueo automático por fechas** - cada puerta se abre en su día correspondiente
- 📱 **Diseño responsive** - optimizado para móvil, tablet y escritorio
- 🎨 **Temática Levante UD** - colores granate, azul y oro
- 🏆 **Sistema de insignias** - desbloquea logros al completar semanas
- 💾 **Progreso guardado** - usa localStorage (sin recolección de datos)
- 🎊 **Animaciones y confeti** - efectos visuales al abrir puertas
- ♿ **Accesible** - navegación por teclado, alto contraste, ARIA labels
- 🔄 **Función compartir** - comparte tu progreso en redes sociales
- 🧪 **Modo prueba** - para revisar todas las puertas durante desarrollo

## 🚀 Inicio Rápido

### Instalación

1. **Clona o descarga** este repositorio
2. **Abre `index.html`** en tu navegador
3. ¡Listo! No requiere instalación ni dependencias

### Estructura de archivos

```
PERSONAL_CaLEONDARIO_ADVIENTO/
├── index.html          # Página principal
├── styles.css          # Estilos y diseño
├── script.js           # Lógica de la aplicación
├── README.md           # Este archivo
└── assets/             # Contenido de cada día
    ├── 1/
    │   └── content.json
    ├── 2/
    │   └── content.json
    ├── ...
    └── 24/
        └── content.json
```

## 📝 Personalización del Contenido

### Añadir contenido a un día

1. Navega a la carpeta `assets/[número_día]/`
2. Edita o crea el archivo `content.json`
3. Usa esta estructura:

```json
{
    "title": "Tu título aquí",
    "text": "Tu mensaje o descripción",
    "image": "nombre-imagen.jpg",
    "video": "nombre-video.mp4",
    "link": {
        "url": "https://ejemplo.com",
        "text": "Texto del enlace"
    }
}
```

### Ejemplo práctico

```json
{
    "title": "¡Gol del Levante UD! ⚽",
    "text": "Revive el mejor momento del partido contra el Valencia CF en el derbi valenciano.",
    "image": "gol-derbi.jpg",
    "link": {
        "url": "https://youtube.com/watch?v=...",
        "text": "Ver gol completo en YouTube"
    }
}
```

### Tipos de contenido soportados

- ✍️ **Texto**: Mensajes, historias, curiosidades
- 🖼️ **Imágenes**: JPG, PNG, WebP, GIF
- 🎥 **Videos**: MP4 (recomendado formato web)
- 🔗 **Enlaces**: A sitios externos o redes sociales

### Tips de contenido

- **Imágenes**: Optimiza tamaño (max 1920x1080px, ~500KB)
- **Videos**: Usa compresión web-friendly
- **Texto**: Mantén mensajes concisos y motivadores
- **Todos los campos son opcionales** - usa solo lo que necesites

## 🎮 Modo Prueba

Para probar todas las puertas sin esperar a diciembre:

### Método 1: Botón Toggle (recomendado)
1. Abre la aplicación
2. Haz click en el toggle "🧪 Modo Prueba" en el header
3. Ahora todas las puertas estarán disponibles

### Método 2: Atajo de Teclado
1. Presiona `Ctrl + Shift + T` (o `Alt + T`)
2. Activa el checkbox "Modo Prueba"
3. Ahora todas las puertas estarán disponibles

### 🔄 Botón Reset
Cuando el modo prueba está activo, aparece un botón **"🔄 Resetear Todo"** que:
- Limpia todo el progreso guardado
- Resetea insignias y puertas abiertas
- Deja la app como recién publicada
- Tiene doble confirmación para seguridad

> ⚠️ **Nota**: El modo prueba y el botón reset son solo para desarrollo. Recuerda ocultarlos antes de publicar (ver `NOTAS_DESARROLLO.md`).

## ⌨️ Atajos de Teclado

- `Enter` o `Espacio` - Abrir puerta seleccionada
- `Flechas` - Navegar entre puertas
- `Escape` - Cerrar modal
- `Ctrl + Shift + T` - Toggle modo prueba
- `Doble clic en título` - Resetear progreso

## 🏅 Sistema de Insignias

Desbloquea insignias especiales al completar hitos:

- 🏆 **Semana 1** - 7 días completados
- ⭐ **Semana 2** - 14 días completados
- 🎁 **Semana 3** - 21 días completados
- 🎄 **Completo** - ¡24 días! ¡Feliz Navidad Granota!

## 🎨 Colores del Levante UD

La aplicación usa la paleta oficial del club:

```css
--color-granate: #8b1538;  /* Granate principal */
--color-azul: #003d82;     /* Azul principal */
--color-oro: #d4af37;      /* Oro/dorado para acentos */
--color-marino: #0a1628;   /* Fondo oscuro marino */
```

## 🌐 Compatibilidad

- ✅ Chrome/Edge (últimas 2 versiones)
- ✅ Firefox (últimas 2 versiones)
- ✅ Safari (últimas 2 versiones)
- ✅ Navegadores móviles (iOS Safari, Chrome Android)

## 📱 Responsive Breakpoints

- **Móvil**: < 768px (1 columna)
- **Tablet**: 768px - 1024px (2-3 columnas)
- **Desktop**: > 1024px (4+ columnas)

## 🔒 Privacidad y Datos

- ✅ **Sin tracking** - no se recopilan datos personales
- ✅ **Solo localStorage** - todo se guarda localmente
- ✅ **Sin cookies** - no se usan cookies de terceros
- ✅ **Sin servidor** - funciona 100% en el navegador

## 🛠️ Desarrollo y Personalización

### Cambiar colores

Edita las variables CSS en `styles.css`:

```css
:root {
    --color-granate: #tu-color;
    --color-azul: #tu-color;
    --color-oro: #tu-color;
}
```

### Cambiar rango de fechas

Edita las constantes en `script.js`:

```javascript
const CONFIG = {
    startDate: new Date('2024-12-01'),
    endDate: new Date('2024-12-24'),
    totalDays: 24
};
```

### Personalizar insignias

Modifica el array de insignias en `script.js`:

```javascript
badges: [7, 14, 21, 24]  // Días para desbloquear insignias
```

## 🚢 Despliegue

### GitHub Pages

1. Sube el proyecto a un repositorio de GitHub
2. Ve a Settings > Pages
3. Selecciona la rama `main` y carpeta raíz
4. Tu calendario estará en: `https://tu-usuario.github.io/nombre-repo/`

### Netlify / Vercel

1. Conecta tu repositorio
2. No requiere configuración build
3. Deploy automático

### Servidor local

```bash
# Python
python -m http.server 8000

# Node.js (con http-server)
npx http-server

# PHP
php -S localhost:8000
```

Luego abre: `http://localhost:8000`

## 🐛 Solución de Problemas

### Las puertas no se abren

- Verifica que estés en diciembre de 2024
- Usa el modo prueba para testing
- Revisa la consola del navegador (F12)

### El contenido no se carga

- Verifica que el archivo `content.json` existe
- Comprueba la sintaxis JSON (usa un validador)
- Revisa las rutas de imágenes/videos

### El progreso se perdió

- Verifica que el navegador permite localStorage
- No uses modo incógnito (no guarda datos)
- Para resetear: doble clic en el título del header

## 🤝 Contribuir

Ideas para mejorar el calendario:

- [ ] Añadir sonidos al abrir puertas
- [ ] Modo oscuro/claro toggle
- [ ] Animaciones más elaboradas
- [ ] PWA (Progressive Web App)
- [ ] Multi-idioma (valenciano, español, inglés)
- [ ] Compartir con imagen generada

## 📄 Licencia

Este proyecto es de código abierto. Siéntete libre de usarlo y modificarlo.

## ❤️💙 Créditos

Sempre amb el nostre poble. Levante UD.

**¡AMUNT LLEVANT!** 🐸⚽

---

### 📞 Soporte

Si tienes problemas o sugerencias:
- Abre un issue en GitHub
- Revisa la documentación en `/assets/README.md`
- Consulta la consola del navegador para errores

### 🎄 ¡Feliz Navidad Granota!

Que este calendario de adviento llene tus días de diciembre con la pasión y el espíritu del Levante UD.

**#AmuntLlevant** 🐸❤️💙

