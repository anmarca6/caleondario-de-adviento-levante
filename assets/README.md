# 📁 Carpeta Assets - Contenido del Calendario

Esta carpeta contiene el contenido personalizado para cada día del Calendario de Adviento.

## 📂 Estructura

Cada día tiene su propia carpeta numerada del 1 al 24:

```
assets/
├── 1/
│   ├── content.json
│   └── (imágenes, videos, etc.)
├── 2/
│   ├── content.json
│   └── ...
├── ...
└── 24/
    ├── content.json
    └── ...
```

## 📝 Formato del archivo content.json

Cada carpeta debe contener un archivo `content.json` con la siguiente estructura:

```json
{
    "title": "Título del día",
    "text": "Descripción o mensaje del día",
    "image": "nombre-imagen.jpg",
    "video": "nombre-video.mp4",
    "link": {
        "url": "https://ejemplo.com",
        "text": "Texto del enlace"
    }
}
```

### Campos disponibles:

- **title** (opcional): Título principal del día
- **text** (opcional): Texto descriptivo o mensaje
- **image** (opcional): Nombre del archivo de imagen (debe estar en la misma carpeta)
- **video** (opcional): Nombre del archivo de video (debe estar en la misma carpeta)
- **link** (opcional): Objeto con url y text para añadir un enlace externo

## 🖼️ Imágenes y Videos

Para añadir imágenes o videos:

1. Coloca el archivo en la carpeta del día correspondiente
2. Añade el nombre del archivo en el `content.json`
3. Ejemplo:

```
assets/5/
├── content.json
└── foto-estadio.jpg
```

```json
{
    "title": "Nuestro Estadio",
    "text": "El Ciutat de València, nuestro hogar granota",
    "image": "foto-estadio.jpg"
}
```

## 💡 Ejemplos

### Día con solo texto:
```json
{
    "title": "Día de reflexión",
    "text": "El espíritu granota vive en cada uno de nosotros"
}
```

### Día con imagen y enlace:
```json
{
    "title": "Momento histórico",
    "text": "Uno de los mejores goles de la temporada",
    "image": "gol-historico.jpg",
    "link": {
        "url": "https://youtube.com/watch?v=...",
        "text": "Ver el gol completo"
    }
}
```

### Día con video:
```json
{
    "title": "Resumen del partido",
    "text": "Revive la emoción del último partido",
    "video": "resumen.mp4"
}
```

## ⚠️ Notas importantes

- Si no existe un `content.json` para un día, se mostrará un mensaje por defecto
- Los campos vacíos (`""`) no se mostrarán
- Optimiza las imágenes y videos para web (formato WebP, compresión)
- Tamaños recomendados de imagen: máximo 1920x1080px, 500KB
- Formatos soportados: JPG, PNG, WebP, GIF para imágenes; MP4 para video

## 🎨 Consejos creativos

Ideas de contenido para cada día:

- 📸 Fotos históricas del club
- ⚽ Mejores goles o jugadas
- 👥 Homenajes a jugadores legendarios
- 🎙️ Anécdotas y curiosidades
- 📊 Estadísticas interesantes
- 🎵 Himnos y canciones granotas
- 🎁 Concursos o sorpresas especiales
- 📅 Fechas importantes del club
- ❤️💙 Mensajes motivacionales
- 🏆 Títulos y logros

¡Sé creativo y haz cada día único! 🐸🎄

