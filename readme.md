# 🚀 Playwright Automation Framework

Este repositorio contiene un framework de automatización de pruebas de extremo a extremo (E2E) utilizando **Playwright**. Está diseñado para ser escalable, fácil de mantener y sigue las mejores prácticas de la industria como el **Page Object Model (POM)**.

## 🛠️ Tecnologías Utilizadas

- **Lenguaje:** JavaScript / TypeScript
- **Framework de Pruebas:** [Playwright](https://playwright.dev/)
- **Reportes:** Playwright HTML Reporter
- **Entorno:** Node.js

## 📋 Requisitos Previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

1.  **Node.js** (Versión 18 o superior)
2.  **Git**

> **Tip para Fedora:** Si no tienes Node.js, puedes instalarlo rápidamente con:
> `sudo dnf install nodejs`

## 🚀 Instalación

1.  Clona el repositorio:

    ```bash
    git clone https://github.com/Jafeth32BM/automation-playwright.git
    cd automation-playwright
    ```

2.  Instala las dependencias:

    ```bash
    npm install
    ```

3.  Instala los navegadores necesarios:

    ```bash
    npx playwright install
    ```

4.  **Instalar dependencias del sistema (Solo Linux):**
    Si estás en Fedora o cualquier otra distro Linux, ejecuta este comando para asegurar que el sistema tenga todas las librerías necesarias para correr los navegadores:
    ```bash
    npx playwright install-deps
    ```

## 🏃 Ejecución de Pruebas

Puedes ejecutar los tests de las siguientes maneras:

- **Modo Headless (Consola):**

  ```bash
  npx playwright test
  ```

- **Modo Interactivo (UI Mode - Recomendado):**

  ```bash
  npx playwright test --ui
  ```

- **Ejecutar un test específico:**
  ```bash
  npx playwright test tests/ejemplo.spec.js
  ```

## 📊 Reportes

Al finalizar las pruebas, Playwright genera un reporte visual. Puedes abrirlo ejecutando:

```bash
npx playwright show-report
```
