# La mansión de los espejismos
Ecología StoryQIA · Regina Freyman

Proyecto de misterio educativo. La lógica y las ilustraciones originales se conservan. No requiere una clave de Gemini. Las tipografías de Google requieren conexión; hay fuentes alternativas locales.

## Publicación
1. Crear un repositorio público llamado `La-mansion-de-los-espejismos`.
2. Subir el contenido descomprimido de este paquete a la raíz de la rama main, incluida la carpeta oculta `.github`.
3. En Settings > Pages > Source, seleccionar **GitHub Actions** (no Deploy from a branch).
4. En Actions, ejecutar el flujo «Publicar la Mansión en GitHub Pages» si no se inicia automáticamente.
5. Revisar que la compilación, la comprobación de tipos y la publicación estén en verde. Abrir la URL indicada por el despliegue.

Si la carpeta `.github` no se subió, crear `.github/workflows/pages.yml` con el contenido del archivo de este paquete.

## Desarrollo local
Node.js 22. Ejecutar `npm install`, `npm run lint`, `npm run build` y `npm run preview`.

## Estado
Configuración adaptada para GitHub Pages. La instalación y compilación no se pudieron ejecutar en el entorno de preparación por falta de acceso al registro npm. Las versiones de dependencias se ajustaron a una combinación conocida, aún pendiente de verificar con el proyecto. El código de juego no se modificó. La primera ejecución de GitHub Actions debe confirmar la compatibilidad antes de anunciar la publicación.
