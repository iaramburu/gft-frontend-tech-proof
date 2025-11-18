# GFT Front-End Tech Proof
La vista inicial mostrará una lista de 20 productos que podrán filtrarse por nombre, de forma que cada vez que el usuario introduce un caracter en el campo de texto la lista muestra todos los productos que incluyen el texto en el nombre. Al hacer click sobre uno de los productos se abre una nueva página con el detalle del producto.

La vista de detalle muestra la imagen junto el nombre, una descripción y una serie de acciones que al hacer click mostrará un panel lateral con el nombre de la acción ejecutada junto con un texto Lorem ipsum. Finalmente, el botón "VOLVER" retornará vista inicial, más concretamente a la posición donde se encontraba el usuario cuando hizo click sobre el producto. No se tendrá en cuenta el filtro de búsqueda si el usuario hace click desde un producto filtrado de la lista.

## Pre-requisitos
Este proyecto requiere que se tenga instalado NojeJS, NPM, Docker Engine y Docker Compose para poder ejecutarlo según las instrucciones de Instalación.

El requerimiento de Docker y Docker Compose viene dado porque para la ejecución del proyecto se ha utilizado WireMock, herramienta open source para simular APIs HTTP. De esta forma se mockearan las llamadas HTTP que se utilizan en la App.

## Instalación
Una vez instalado el software requerido, primeramente se procederá con la ejecución de WireMock a través de Docker.

Para ello, se abrira un terminal o consola y nos colocaremos sobre la carpeta "<REPO_BASE_PATH>/wiremock/docker-compose"

```
cd <REPO_BASE_PATH>/docker-compose
docker-compose.exe -f docker-compose.yml pull
docker-compose.exe -f docker-compose.yml -p gft-frontend-tech-proof up -d
```

Una vez realizado este paso, se habrá creado una instancia de WireMock con los endpoints necesarios para la ejecución.

# Ejecución
Para la ejecución de la App se han generado 4 scripts diferentes.

```
    "start": Lanza la App en el puerto 3000 -> http://localhost:3000
    "build": Compila la App para producción
    "test": Ejecuta los tests unitarios de la App
    "lint": Analiza el código de la App
```

y se ejecutarán de la siguiente manera:

```
npm <NOMBRE_SCRIPT>
```
