# Academia Ugarte - Web Landing Page

Este repositorio contiene la landing page y el centro de tutoriales interactivos para **Academia Ugarte**, una plataforma de preparación universitaria de código abierto y libre.

La aplicación principal está desplegada en: [https://mcasaniv.github.io/Academia-Ugarte/](https://mcasaniv.github.io/Academia-Ugarte/)

## 🚀 Características del Sitio
- **Diseño Moderno & Adaptable (Mobile-First):** Interfaz limpia, responsiva, con tipografía estilizada, degradados y micro-animaciones.
- **Soporte de Doble Tema (Modo Claro / Modo Oscuro):** Detección automática de la preferencia del sistema operativo y almacenamiento en el navegador (`localStorage`).
- **Simulador Interactivo en el Hero:** Muestra visualmente las funciones principales de la aplicación original.
- **Centro de Tutoriales Integrado:** Navegación por pestañas laterales sin recarga de página para facilitar la lectura.
- **Validador de Esquemas JSON Interactivo:** Permite a los estudiantes o profesores pegar sus cuestionarios personalizados y comprobar si la estructura es 100% compatible con la app.
- **Optimizado para SEO:** Etiquetas meta listas para indexación y búsqueda.

## 📂 Archivos del Proyecto
```text
Academia-Ugarte-Web/
├── index.html            # Landing page principal
├── tutoriales.html       # Centro de guías y validador de datos
├── README.md             # Documentación del proyecto
├── css/
│   └── styles.css        # Variables de diseño y estilos globales
└── js/
    ├── main.js           # Animaciones de scroll, menú y tema
    └── tutorials.js      # Lógica de pestañas y validador JSON
```

## 💻 Ejecución Local
Dado que el proyecto está estructurado con **HTML, CSS y Javascript puro**, no requiere ningún paso de compilación o instalación de dependencias `node_modules`.

Puedes ejecutarlo localmente de las siguientes maneras:
1. **Doble Clic:** Abre el archivo `index.html` directamente en tu navegador web de preferencia.
2. **Servidor Local (Recomendado):** Si usas VS Code, puedes iniciar un servidor utilizando la extensión **Live Server**, o mediante la consola de comandos de Node:
   ```bash
   # Alternativa rápida usando npx
   npx serve .
   ```

## 🌐 Despliegue Estático

### En GitHub Pages
1. Sube este directorio a un repositorio en GitHub.
2. En GitHub, ve a **Settings** > **Pages**.
3. En el apartado *Build and deployment*, bajo **Source**, selecciona `Deploy from a branch`.
4. Elige tu rama (habitualmente `main` o `master`) y la carpeta raíz `/root`.
5. Haz clic en **Save**. En unos minutos tu landing page estará en línea en `https://<nombre-usuario>.github.io/<nombre-repositorio>/`.

### En Netlify
1. Conecta tu repositorio de GitHub directamente a Netlify o haz un "drag and drop" de la carpeta del proyecto en la consola de carga de Netlify.
2. Dado que no requiere comandos de construcción (*build command*), deja en blanco dicho campo y establece el directorio de publicación (*publish directory*) como `./` o vacío.
3. Haz clic en **Deploy site** y tendrás tu web desplegada en un dominio gratuito de Netlify de forma instantánea.
