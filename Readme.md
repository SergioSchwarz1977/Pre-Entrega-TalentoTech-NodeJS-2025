# FakeStore API CLI

Este proyecto es una interfaz de línea de comandos (CLI) para interactuar con la [FakeStoreAPI](httpss://fakestoreapi.com/). Permite realizar operaciones básicas CRUD (Crear, Leer, Eliminar) sobre los productos de la API.

![FakeStore API](FakestoreApi.svg)

## Requisitos

*   [Node.js](httpss://nodejs.org/) (v18 o superior).

## Instalación

1.  Clona este repositorio en tu máquina local.
2.  Abre una terminal y navega hasta el directorio del proyecto.
3.  No se requieren dependencias adicionales si usas Node.js v18+.

## Uso

Todos los comandos se ejecutan a través de `npm start` seguido de los argumentos correspondientes.

### Comandos Disponibles

#### Obtener todos los productos

```bash
npm start GET products
```

#### Obtener un producto por su ID

```bash
npm start GET products <id>
```

#### Agregar un nuevo producto

```bash
npm start POST products "<title>" <price> "<category>"
```
*Nota: Si el título o la categoría contienen espacios, asegúrate de encerrarlos entre comillas.*

#### Eliminar un producto por su ID

```bash
npm start DELETE products <id>
```

## Autor

*   **Schwarz Sergio Sebastian**
