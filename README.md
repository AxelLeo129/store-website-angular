#### Panadely Web Site

### Colaboradores

<table>
  <tr>
    <td align="center"><a style="color: black" href="https://github.com/amilcar-code"><img src="https://github.com/amilcar-code.png" width="100" height="100" alt="Amilcar Xicay"><br>Amilcar Xicay</a></td>
    <td align="center"><a style="color: black" href="https://github.com/AxelLeonardo-code"><img src="https://github.com/AxelLeonardo-code.png" width="100" height="100" alt="Axel Leonardo"><br>Axel Leonardo</a></td>
  </tr>
</table>

Realizado con las siguientes tecnologías:

- Node JS v22.14.0
- NPM v10.9.2
- Javascript
- Typesscript
- Angular 19.2.0

Despliegue:

- Firebase

## Instalación

Sigue estos pasos para configurar el proyecto localmente:

1. *Clonar repositorio*

    Abre una terminal y ejecuta el siguiente comando para clonar el repositorio:
    ```bash
    git clone https://github.com/codesmartds/panadely
    ```

2. *Instalar Node JS y agregar entorno local*

    Asegúrate tener la versión de Node JS v20.13.0 instalada. Si aún no lo tienes, puedes descargarlo desde la [página oficial de Node JS](https://nodejs.org/en/download).
    Haz lo mismo con Angular 17. Si aún no lo tienes, puedes descargarlo desde la [página oficial de Angular](https://angular.dev/overview).
    Una vez instaladas las herramientas, abre una terminar el proyecto y realiza lo siguiente:
    
    - Instala las dependencias: 
    ```bash
    npm install
    ```
    
4. *Ejecutar el proyecto*

    Para ejecutar el proyecto, dentro de la misma terminal ejecuta el siguietne comando: 
    ```bash
    ng serve -o
    ```

## Despliegue a producción

Sigue estos pasos para configurar el proyecto localmente:


1. *Build de la aplicación*

    Abre una terminal y ejecuta el siguiente comando para crear el build:
    ```bash
    ng build
    ```

3. *Subir build a Firebase*

    Al finalizar el build, se debe subir el proyecto a Firebase Hosting con el siguiente comando:
    ```bash
    firebase deploy --only hosting
    ```

#### Nota:

  Pedir acceso al administrador del proyecto agregar al desarrollador al proyecto de Firebase.

## Licencia

MIT

*Free Software, software to learn!*
