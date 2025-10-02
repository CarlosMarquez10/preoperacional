# Sistema de Preoperacionales v02

## 📋 Descripción del Proyecto

El Sistema de Preoperacionales v02 es una aplicación web diseñada para la gestión y control de evaluaciones preoperacionales de empleados. Este sistema permite:

- **Gestión de Personal**: Visualización y administración de datos de empleados
- **Control de Pendientes**: Seguimiento de evaluaciones médicas y habilitaciones pendientes
- **Reportes y Estadísticas**: Generación de reportes por sede y área
- **Carga de Datos**: Funcionalidades para subir información mensual y habilitaciones
- **Búsqueda Avanzada**: Sistema de búsqueda de registros por diferentes criterios
- **Descarga de Datos**: Exportación de información a Excel

## 🏗️ Estructura del Proyecto

```
Preoperacionales-v02/
├── css/
│   └── style.css              # Estilos principales
├── img/                       # Recursos gráficos e iconos
├── js/
│   ├── api.js                 # Funciones de API
│   ├── BarraLateral.js        # Componente barra lateral
│   ├── Cards.js               # Componentes de tarjetas
│   ├── MostrarPendientes.js   # Gestión de pendientes
│   ├── PendientesCantidad.js  # Contadores de pendientes
│   ├── buscarRegistro.js      # Funcionalidad de búsqueda
│   ├── descargarDatosExcel.js # Exportación a Excel
│   ├── fotoEmpleados/         # Fotos de empleados (local)
│   ├── main.js                # Archivo principal
│   ├── modales.js             # Gestión de modales
│   ├── ordenarDatosPorSedeyArea.js # Ordenamiento de datos
│   ├── personal.js            # Gestión de personal
│   ├── subirHabilitaciones.js # Carga de habilitaciones
│   ├── subirMensual.js        # Carga mensual
│   └── variablesDom.js        # Variables del DOM
├── index.html                 # Página principal
├── .gitignore                 # Archivos ignorados por Git
└── README.md                  # Este archivo
```

## 🔧 Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Estilos**: CSS personalizado
- **Iconografía**: SVG y PNG
- **Exportación**: Funcionalidades para Excel

## ⚠️ Requisitos del Backend

### 🚨 IMPORTANTE - Configuración del Backend Necesaria

Este proyecto frontend requiere un backend para funcionar completamente. Se necesita implementar:

#### API Endpoints Requeridos:
- `GET /api/preoperacionales` - Obtener datos de preoperacionales
- `GET /api/empleados` - Obtener información de empleados
- `GET /api/pendientes` - Obtener evaluaciones pendientes
- `POST /api/habilitaciones` - Subir nuevas habilitaciones
- `POST /api/datos-mensuales` - Subir datos mensuales
- `GET /api/reportes` - Generar reportes por sede/área

#### Base de Datos:
- Tablas para empleados, evaluaciones, habilitaciones, sedes, áreas
- Relaciones entre empleados y sus evaluaciones
- Histórico de evaluaciones y estados

#### Configuración CORS:
- Permitir requests desde el dominio del frontend
- Configurar headers apropiados para las peticiones AJAX

#### Autenticación (Recomendado):
- Sistema de login para usuarios autorizados
- Roles y permisos según el tipo de usuario

## 📁 Carpeta fotoEmpleados

### Estructura y Uso

La carpeta `js/fotoEmpleados/` contiene las fotografías de los empleados organizadas de la siguiente manera:

- **Nomenclatura**: Los archivos se nombran con el número de identificación del empleado
- **Formato**: `{numero_identificacion}.jpg`
- **Ejemplos**: 
  - `1003175012.jpg`
  - `1090174318.jpg`
  - `88136925.jpg`

### Características:
- **Privacidad**: Esta carpeta está excluida del repositorio Git por razones de privacidad
- **Uso Local**: Las fotos solo existen en el entorno local de desarrollo
- **Integración**: El sistema busca automáticamente la foto correspondiente al ID del empleado

### Configuración para Producción:
Para un entorno de producción, se recomienda:
1. Almacenar las fotos en un servidor de archivos seguro
2. Implementar un sistema de autenticación para acceso a las imágenes
3. Usar URLs dinámicas que apunten al servidor de archivos
4. Considerar el redimensionamiento automático de imágenes

## 🚀 Instalación y Uso

1. **Clonar el repositorio**:
   ```bash
   git clone https://github.com/CarlosMarquez10/preoperacional.git
   ```

2. **Configurar el backend** (Ver sección de requisitos del backend)

3. **Agregar fotos de empleados**:
   - Crear la carpeta `js/fotoEmpleados/`
   - Agregar las fotos con el formato `{id_empleado}.jpg`

4. **Abrir en navegador**:
   - Abrir `index.html` en un servidor web local
   - Asegurar que el backend esté ejecutándose

## 📝 Notas de Desarrollo

- El proyecto utiliza JavaScript vanilla (sin frameworks)
- Las funciones están modularizadas en archivos separados
- Se implementa un sistema de componentes personalizado
- Compatible con navegadores modernos

## 🤝 Contribución

Para contribuir al proyecto:
1. Fork del repositorio
2. Crear una rama para la nueva funcionalidad
3. Realizar los cambios necesarios
4. Enviar un Pull Request

## 📄 Licencia

Este proyecto es de uso interno para la gestión de preoperacionales.

---

**Desarrollado por**: Carlos Márquez  
**Versión**: 2.0  
**Última actualización**: 2024