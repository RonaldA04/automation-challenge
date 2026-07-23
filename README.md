# Automation Challenge

## Descripción

Este proyecto implementa un framework de automatización para pruebas de **APIs REST** y **aplicaciones Web**, desarrollado en **Node.js**, utilizando:

* Jest
* Selenium WebDriver
* Axios
* Page Object Model (POM)

El objetivo es demostrar la automatización de pruebas funcionales, reutilización de código y preparación para integración continua mediante Azure DevOps.

---

# Tecnologías utilizadas

* Node.js 24.x
* Jest
* Selenium WebDriver
* Axios
* ChromeDriver
* EdgeDriver
* Dotenv
* Jest HTML Reporters

---

# Estructura del proyecto

```text
automation-challenge
│
├── api/
│   ├── auth.test.js
│   └── booking.test.js
│
├── config/
│   └── config.js
│
├── data/
│   ├── booking.json
│   └── checkout.json
│
├── pages/
│   ├── BasePage.js
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── CheckoutOverviewPage.js
│   └── CheckoutCompletePage.js
│
├── tests/
│   ├── browser.test.js
│   ├── login.test.js
│   ├── login-negative.test.js
│   └── purchase.test.js
│
├── utils/
│   ├── ApiClient.js
│   ├── AuthHelper.js
│   ├── BookingHelper.js
│   ├── DriverFactory.js
│   └── ScreenshotHelper.js
│
├── reports/
├── screenshots/
├── .env
├── jest.config.js
├── package.json
└── README.md
```

---

# Configuración

Instalar dependencias:

```bash
npm install
```

Configurar el archivo `.env`:

```properties
BASE_API_URL=https://restful-booker.herokuapp.com
BASE_WEB_URL=https://www.saucedemo.com

API_USERNAME=admin
API_PASSWORD=password123

WEB_USERNAME=standard_user
WEB_PASSWORD=secret_sauce

BROWSER=chrome
```

---

# Ejecución

## Ejecutar únicamente pruebas API

```bash
npm run test:api
```

---

## Ejecutar únicamente pruebas Web

```bash
npm run test:web
```

---

## Ejecutar todo el proyecto

```bash
npm run test:all
```

---

# Casos automatizados

## API REST

* Autenticación
* Crear reserva
* Consultar reserva
* Actualizar reserva
* Actualización parcial
* Eliminar reserva
* Validar recurso inexistente

---

## Aplicación Web

* Apertura de SauceDemo
* Inicio de sesión exitoso
* Inicio de sesión con credenciales inválidas
* Flujo completo de compra

---

# Arquitectura

El proyecto implementa el patrón **Page Object Model (POM)** para separar la lógica de automatización de las pruebas.

También utiliza:

* Driver Factory
* Helpers reutilizables
* Configuración mediante variables de entorno
* Datos de prueba externos
* Reportes HTML

---

# Navegadores soportados

* Google Chrome
* Microsoft Edge

La selección del navegador se realiza mediante la variable:

```properties
BROWSER=chrome
```

o

```properties
BROWSER=edge
```

---

# Reportes

Después de cada ejecución se genera automáticamente un reporte HTML en:

```text
reports/report.html
```

---

# Integración Continua

El proyecto está preparado para ejecutarse mediante Azure DevOps Pipeline utilizando Node.js y Jest.

---

## Azure DevOps Pipeline

El proyecto incluye un pipeline de Azure DevOps que realiza automáticamente las siguientes actividades:

- Instalación de Node.js
- Instalación de dependencias (`npm ci`)
- Ejecución de pruebas de API y Web
- Generación de reportes HTML y JUnit
- Publicación de resultados y artefactos

Pipeline:

Developer Push
      │
      ▼
Azure DevOps
      │
      ▼
Install Node.js
      │
      ▼
npm ci
      │
      ▼
Run Automation Tests
      │
      ▼
Generate Reports
      │
      ▼
Publish Results

# Autor

Ronald Acevedo
