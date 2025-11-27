# 🚀 Inicio Rápido - 5 Minutos

Una guía visual y rápida para empezar con tu Calendario de Adviento del Levante UD.

## ✅ Paso 1: Abre la aplicación (30 segundos)

1. Descarga o clona este repositorio
2. Haz doble clic en `index.html`
3. ¡Listo! Tu calendario ya está funcionando

**No necesitas instalar nada** - es 100% HTML/CSS/JavaScript puro.

---

## 🎨 Paso 2: Personaliza tu primer día (2 minutos)

### Opción A: Contenido solo con texto

Abre: `assets/1/content.json`

```json
{
    "title": "¡Hola Granota! 🐸",
    "text": "Bienvenido al calendario de adviento más granota",
    "image": "",
    "video": "",
    "link": {
        "url": "",
        "text": ""
    }
}
```

Guarda y recarga la página. ¡Ya funciona!

### Opción B: Añadir una imagen

1. Pon tu foto en: `assets/1/mi-foto.jpg`
2. Edita `content.json`:

```json
{
    "title": "Mi Foto Granota 📸",
    "text": "Esta es mi foto favorita del Levante",
    "image": "mi-foto.jpg",
    "video": "",
    "link": {
        "url": "",
        "text": ""
    }
}
```

---

## 🧪 Paso 3: Activa el modo prueba (30 segundos)

Para probar TODAS las puertas sin esperar a diciembre:

1. Abre la aplicación
2. Presiona: `Ctrl + Shift + T` (Windows/Linux) o `⌘ + Shift + T` (Mac)
3. Activa el checkbox "Modo Prueba"
4. ¡Ahora todas las puertas están desbloqueadas!

---

## 🎁 Paso 4: Añade contenido a más días (2 minutos)

Usa la **copia rápida**:

```bash
# Copia el contenido del día 1 a otros días
cp assets/1/content.json assets/3/content.json
cp assets/1/content.json assets/5/content.json
```

Luego edita cada uno con contenido diferente.

### 📋 Plantilla rápida para copiar-pegar:

**Día con historia:**
```json
{
    "title": "Historia Granota 📚",
    "text": "El Levante UD fue fundado en 1909. Más de 100 años de pasión azulgrana.",
    "image": "",
    "video": "",
    "link": {
        "url": "https://levanteud.com",
        "text": "Ver más"
    }
}
```

**Día con motivación:**
```json
{
    "title": "¡Amunt Llevant! 💪",
    "text": "Cada día es una oportunidad para brillar como lo hace nuestro equipo en el campo.",
    "image": "",
    "video": "",
    "link": {
        "url": "",
        "text": ""
    }
}
```

---

## 📱 Paso 5: Prueba en móvil (30 segundos)

### Método 1: Servidor local

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node
npx http-server -p 8000
```

Luego abre en tu móvil: `http://tu-ip-local:8000`

### Método 2: Sube a GitHub Pages (gratis)

1. Crea un repositorio en GitHub
2. Sube todos los archivos
3. Ve a Settings > Pages
4. Activa GitHub Pages
5. Tu URL: `https://tu-usuario.github.io/nombre-repo/`

---

## 🎯 Checklist Rápido

- [ ] ¿Abre `index.html` sin errores?
- [ ] ¿Se ven los colores granate y azul?
- [ ] ¿Funciona el modo prueba? (`Ctrl+Shift+T`)
- [ ] ¿Se abre el modal al hacer clic en una puerta?
- [ ] ¿Aparece tu contenido personalizado?
- [ ] ¿Funciona en móvil?

Si todo está ✅ → **¡Felicidades! Ya tienes tu calendario funcionando**

---

## 🆘 Solución Express de Problemas

### "No se ve nada"
→ Verifica que `index.html`, `styles.css` y `script.js` estén en la misma carpeta

### "No se abre la puerta"
→ Activa el modo prueba o espera a diciembre 2024

### "No aparece mi imagen"
→ Verifica:
1. La imagen está en `assets/[número]/`
2. El nombre coincide EXACTAMENTE (mayúsculas/minúsculas)
3. El formato es JPG, PNG o WebP

### "JSON Error"
→ Valida tu JSON en: https://jsonlint.com/
→ Verifica que todas las comillas sean dobles `"`, no simples `'`

---

## 🎨 Personalización Express

### Cambiar colores:

Abre `styles.css` y edita:

```css
:root {
    --color-granate: #8b1538;  /* Cambia aquí */
    --color-azul: #003d82;     /* Cambia aquí */
    --color-oro: #d4af37;      /* Cambia aquí */
}
```

### Cambiar texto del header:

Abre `index.html` (línea ~19):

```html
<h1 class="header-title">
    Tu Título Aquí 🎄
</h1>
```

---

## 📚 ¿Necesitas más?

- **Documentación completa**: Lee `README.md`
- **Ejemplos de contenido**: Ve `assets/EJEMPLOS.md`
- **Estructura de assets**: Lee `assets/README.md`

---

## 🎄 ¡Ya estás listo!

Ahora solo tienes que:

1. ✍️ Crear contenido para cada día
2. 📸 Añadir fotos granotas
3. 🎁 Compartir con la familia granota

**¡AMUNT LLEVANT!** 🐸❤️💙

---

### ⏱️ Tiempo total invertido: ~5 minutos

¿Quieres hacer algo más avanzado? Consulta el `README.md` principal para:
- PWA (Progressive Web App)
- Personalización avanzada
- Despliegue en hosting
- Añadir videos
- Y mucho más...

