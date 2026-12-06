# Picta-FDM

[![en readme](https://img.shields.io/badge/readme-en-red?logo=readme&logoColor=red&label=readme)](https://github.com/Spheres-cu/picta-fdm#picta-fdm)
[![es leeme](https://img.shields.io/badge/readme-es-brightgreen?logo=readme&logoColor=brightgreen&label=leeme)](https://github.com/Spheres-cu/picta-fdm/blob/main/README.es.md#picta-fdm)

![GitHub Release](https://img.shields.io/github/v/release/Spheres-cu/picta-fdm?logo=refinedgithub&logoColor=FFFFFF)
![GitHub Downloads (all assets, all releases)(https://img.shields.io/badge/descargas-green?logo=github&logoColor=1f1f23&labelColor=fbfbfb&color=brightblue)](https://img.shields.io/github/downloads/Spheres-cu/picta-fdm/total)
![GitHub License](https://img.shields.io/github/license/Spheres-cu/picta-fdm)
![GitHub Repo stars](https://img.shields.io/github/stars/Spheres-cu/picta-fdm)

![Picta-fdm Logo](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/logo-miniaturas.png?raw=true)

[![Free Download Manager](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/fdm_2.png?raw=true)](https://www.freedownloadmanager.org/ "Free Download Manager")

Proporciona soporte para descargar videos de [www.picta.cu](https://picta.cu) y [Youtube](https://www.youtube.com) es un complemento para [Free download Manager](https://www.freedownloadmanager.org/).

Basado en [picta-dl](https://github.com/oleksis/picta-dl) descargador de videos para Picta.cu y [yt-dlp](https://github.com/yt-dlp/yt-dlp)

## Instalación

1. Descargue el último lanzamiento [release](https://github.com/Spheres-cu/picta-fdm/releases/latest).

2. Cree el archivo de configuración (config) para PICTA-DL (si la carpeta YT-DLP no existe, debe crearlo):

    *En Windows:*

    ```text
    %AppData%\yt-dlp\config
    ```

    *En Linux:*

    ```text
    ~/.config/yt-dlp/config
    ```

    - *Y el archivo de configuración debe tener:*

    ```text
    # Usuario y contraseña
    -u <tu_usuario_picta>

    -p <tu_contraseña_picta>
    ```

    ~~Si configuró una credencial *.netrc*, **elimínela del archivo de configuración** debido a una vulnerabilidad de seguridad [CVE-2026-26331](https://nvd.nist.gov/vuln/detail/CVE-2026-26331) ya no se recomienda.~~

    **Ó**

    **<ins>Recomendado</ins>**

    *Usar las credenciales de .netrc:*

    *Crear el archivo .netrc en ```%USERPROFILE%``` (Windows) y añadir:*

    ```text
    machine <extractor> login <usuario> password <contraseña>
    ```

    *Donde:*

    ```text
    - extractor = picta

    - login = tu usuario de picta

    - password = tu contraseña de picta
    ```

    *Y solamente añadir a config:*

    ```text
    --netrc
    ```

    *Este script puede crear el archivo con las credenciales:*

    ```bash
    @echo off
    setlocal enabledelayedexpansion

    set NETRC_FILE=%USERPROFILE%\.netrc

    echo Creando archivo .netrc en %USERPROFILE%
    echo.
    set /p "login=Entre login(usuario de picta): "

    for /f "delims=" %%p in ('powershell -Command "$password = Read-Host -AsSecureString 'Entre password'; $BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($password); [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)"') do set "password=%%p"

    set "password=!password: =!"
    set "password=!password: =!"

    echo|set /p="machine picta login !login! password !password!" > "%NETRC_FILE%"

    echo.
    echo El archivo .netrc ha sido creado satisfactoriamente en: %NETRC_FILE%
    echo.
    echo Contenido de .netrc:
    type "%NETRC_FILE%"

    set "password="
    ```

    *Crea un archivo, por ejemplo: "crear_archivo_netrc.cmd", pega el código anterior y ejecútalo en una consola de Windows.*

    *En Linux, el procedimiento es el mismo, pero en el archivo ```~/.netrc``` puedes crear las credenciales.*

3. Instale picta-fdm.fda desde el menú *Complementos* de FDM con la opción: *Instalar complemento desde archivo*.

## Requisitos

1. Python 3.11 o superior

    > Si no tiene Python instalado en su sistema, Free Download Manager le da la opción de instalarlo.

2. Free Download Manager la última versión.

3. Un entorno de ejecución de JavaScript: [Deno](https://docs.deno.com/runtime)

    > Si aún no tiene instalado Deno en su sistema, Free Download Manager le brinda la opción de instalarlo.

## Forma de Uso

1. Ingrese a [www.picta.cu](https://www.picta.cu) con su cuenta.

2. Busque el contenido que desea descargar.

3. Copie un enlace del video de su elección.

4. Pegue el enlace a FDM.

5. Seleccione los archivos a descargar y dónde descargarlos.

### Descargas opcionales

Desde la versión 1.1.4, puedes descargar listas de reproducción personales y resultados de búsqueda:

#### Para descargar una lista de reproducción personal, primero debes crear una

- Desde la página del vídeo:

1. Haz clic en los tres puntos de la esquina inferior derecha.
2. Haz clic en `Agregar lista de reproducción`. Crea una nueva si no existe y agrega el video.\
![Picta-fdm usage](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/add_playlist.png?raw=true)
3. Una vez que hayas agregado todos los videos que deseas, ve a `Mis listas` en tu perfil, en la esquina superior derecha.
4. Reproduce alguno de los videos de tu lista de reproducción y copia la URL de la barra de direcciones del navegador.\
![Picta-fdm usage](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/run_playlist.png?raw=true)
5. Pega la URL copiada en FDM.

#### Para descargar resultados de búsqueda

1. Crea una URL con este formato: `https://www.picta.cu/search/<consulta>`, donde `consulta` es tu parámetro de búsqueda.
2. Pega la URL creada en FDM.

**Ej. URLs de búsqueda:**

```texto
"https://www.picta.cu/search/*House of the Dragon S01*"
"https://www.picta.cu/search/smallville"
"https://picta.cu/search/*The Long Halloween*"
"https://www.picta.cu/search/*The last of us S0*"
"https://www.picta.cu/search/*What if* 3x"
"https://www.picta.cu/search/*Super Mario La pelicula"
"https://www.picta.cu/search/*Superman*"
```

#### Buscar series

1. Cree una URL con este formato: `https://www.picta.cu/serie/<consulta>` donde consulta es el parámetro de búsqueda de la serie.
2. Pegue la URL creada en FDM.

> En este método de búsqueda intenta pasar el nombre exacto de la serie o un patrón entre ** evitando pronombres como: *el, de, un, etc.*

**Ejemplos de URL de búsqueda de series:**

```text
"https://picta.cu/serie/*House Dragon*"
"https://picta.cu/serie/Gravity falls"
"https://picta.cu/serie/56 días"
```

Verás una lista de reproducción de vídeos de tu búsqueda anterior.

¡Diviértete, descarga, buena suerte, dame una estrella! :wink:

![Picta-fdm usage](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/usage_01.png?raw=true)

![Picta-fdm usage](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/usage_02.png?raw=true)

![Picta-fdm usage](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/usage_03.png?raw=true)

## Capturas de pantalla

![Picta-fdm screenshots](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/00_download_playlist.png?raw=true)

![Picta-fdm screenshots](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/01_download_playlist.png?raw=true)

![Picta-fdm screenshots](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/02_download_playlist.png?raw=true)

## Solución de problemas

### Error HTTP 404: No encontrado

Algunas listas de reproducción multimedia pueden mostrar un error como "No encontrado". Esto puede deberse a que se borró el contenido o a algún error al subirlo a [www.picta.cu](https://www.picta.cu). En ese caso, verá el mensaje de error: "Error HTTP 404: No encontrado".

![Picta-fdm troubleshooting](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/HTTP_Error_404_Not_Found.png?raw=true)

### Solución de problemas con la firma del plugin

Si recibe algún error basado en la firma del complemento, puede activar el modo de desarrollo, este modo permite la ejecución del complemento sin la restricción de la API 9.

![Picta-fdm dev mode](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/dev_mode.png?raw=true)

### Permitir que los complementos utilicen cookies del navegador (para descargas de YouTube)

A veces puedes obtener el error HTTP 403 0 429 de Youtube debido al sobre paso del límite de solicitudes para descargar sin una cuenta de usuario, pero si activas la opción de "Permitir que los complementos utilicen cookies del navegador web" en la sección de complementos puedes evitar ese problema, pero ten cuidado con el límite de solicitudes y la cantidad de descarga porque tu cuenta en YT puede ser bloqueada por un tiempo determinado o permanente.

El uso de cookies del navegador web no funciona bien en los navegadores basados ​​en Chrome en Windows, por lo que recomiendo utilizar Firefox en su lugar.

Con Linux, esta característica funciona en casi cualquier navegador web: Brave, Firefox, Chrome, Chrome, Edge, Opera, Safari, Vivaldi, Whale.

### El sitio (Picta) cierra la sesión del usuario tras realizar descargas mediante el complemento

Puede ocurrir que tras descargas con el plugin Picta cierre la sesión del navegador, esto se debe a que Picta genera un token de acceso único por dispositivo y al acceder con el plugin se crea un nuevo token que invalida el del navegador, para resolver este problema debe seguir los siguientes pasos:

1. Instalar una extensión en el navegador que le permita obtener su **token de acceso** y copiar este en el archivo de configuración de yt-dlp tal y como se explica en la [guía de instalación](https://github.com/Spheres-cu/picta-fdm/blob/main/README.es.md#instalaci%C3%B3n).  
La extensión se llama: ***Token Devtools Inspector*** la cual se encuentra disponible para navegadores chromium (Chrome, Brave, Edge, etc.) en la [*Web Store*](https://chromewebstore.google.com/category/extensions?utm_source=ext_sidebar&hl=es):
Enlace: [**Token Devtools Inspector**](https://chromewebstore.google.com/detail/token-devtools-inspector/enlnbonndfjonmelmplbmgnobjffbhoj?hl=es).  
Y para Firefox: [**Token Devtools Inspector**](https://addons.mozilla.org/es-MX/firefox/addon/token-devtools-inspector/).

2. Después de instalada debe acceder al sitio de [Picta](https://www.picta.cu) y abrir las opciones de desarrollador en su navegador con la combinación de las teclas: ***Control (ctrl) + Mayúsculas (shift) + i*** e ir a la pestaña de: **Token inspector** donde encontrará varios botones con el texto ***Copy token***, de un clic para copiar el **token** en cualquiera de ellos.  
Nota: Si la pestaña de **Token inspector** le aparece vacía refresque la página con F5.  
![Token inspector](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/token_inspector.png?raw=true)

3. Usar un script (PowerShell para Windows ó Bash para Linux) para pasar el **token** a su archivo de configuración (config) como argumento:  
`--extractor-args "picta:token=<token_copiado>"`  
Para facilitarle este proceso hay dos scripts uno para Windows y otro para Linux los cuales le agregan el argumento de token a su archivo de configuracion:  
***Windows (PowerShell)***:

```powershell
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true, Position = 0)]
    [string]$Token
)

$ErrorActionPreference = 'Stop'
$configDir  = Join-Path $env:APPDATA 'yt-dlp'
$configFile = Join-Path $configDir 'config'

try {
    if (-not (Test-Path $configDir)) {
        throw "No config directory found"
    }
    if (-not (Test-Path $configFile)) {
        throw "No config file found"
    }

    $lines = @()
    $lines = Get-Content -LiteralPath $configFile

    $pictaPattern = '^\s*--extractor-args\s+[''"]?picta:'
    $newLine      = '--extractor-args "picta:token={0}"' -f $Token

    $found = $false
    $output = foreach ($line in $lines) {
        if ($line -match $pictaPattern) {
            if (-not $found) {
                $newLine
                $found = $true
            }
        } else {
            $line
        }
    }

    if (-not $found) {
        $output = @($output) + $newLine
    }

    $output | Set-Content -LiteralPath $configFile -Encoding utf8

    Write-Host "Updated '$configFile' with picta token."
} catch {
    throw "$($_.Exception.Message)"
}
```

Cree un archivo con el nombre de `Set-PictaToken.ps1` y pegue el código anterior abra una ventana de consola de PowerShell (pwsh) (ojo no de Windows CMD) y ejecute:  

```powershell
.\Set-PictaToken.ps1 -Token <el_token_copiado>
```

donde `el_token_copiado` es el token que copió del **Token inspector** del paso `#2`  
*Nota*: Como mejor alternativa puede pasar ese código a su archivo de perfil de PowerShell como una función de forma tal que se ejecute en cualquier ventana de consola de pwsh, más detalles de como hacerlo: [Crear perfil de PowerShell](https://learn.microsoft.com/es-es/powershell/module/microsoft.powershell.core/about/about_profiles?view=powershell-7.6) la función quedaría como:  

```powershell
function Set-PictaToken {
# Aquí ponga el código anterior
...
}
```

***Linux (Bash)***:  
Para el caso de Linux un script similar le ayudaría a crear el argumento con el token:  

```shell
#!/usr/bin/env bash

set -euo pipefail

if [ "$#" -ne 1 ] || [ -z "${1:-}" ]; then
    echo "Usage: $0 <TOKEN>" >&2
    exit 1
fi

TOKEN="$1"
CONFIG_DIR="${XDG_CONFIG_HOME:-$HOME/.config}/yt-dlp"
CONFIG_FILE="$CONFIG_DIR/config"

NEW_LINE="--extractor-args \"picta:token=${TOKEN}\""

PICTA_PATTERN='^[[:space:]]*--extractor-args[[:space:]]+['"'"'"]?picta:'

TMP_FILE="$(mktemp)"
trap 'rm -f "$TMP_FILE"' EXIT

found=0
while IFS= read -r line || [ -n "$line" ]; do
    if [[ "$line" =~ $PICTA_PATTERN ]]; then
        if [ "$found" -eq 0 ]; then
            printf '%s\n' "$NEW_LINE" >> "$TMP_FILE"
            found=1
        fi
    else
        printf '%s\n' "$line" >> "$TMP_FILE"
    fi
done < "$CONFIG_FILE"

if [ "$found" -eq 0 ]; then
    printf '%s\n' "$NEW_LINE" >> "$TMP_FILE"
fi

mv "$TMP_FILE" "$CONFIG_FILE"
echo "Updated '$CONFIG_FILE' with picta token."
```

Cree un archivo con el nombre de `Set-PictaToken.sh` y pegue el código anterior, abra una ventana de shell de Linux y ejecute:  

```shell
./Set-PictaToken.sh <el_token_copiado>
```

> **Nota:** Cada token que le genera el sitio web de Picta dura alrededor de 10 horas y cuando este se guarda con el plugin: picta-fdm después de haber realizado una descarga este le asigna ese mismo tiempo de uso y es leído desde una caché por ese período pero cuando se vence el tiempo le saldrá un error en FDM (Free Download Manager) pidiéndole que renueve el token de acceso por tanto debe ejecutar los pasos `#2` y `#3` para actualizarlo.

Si no desea usar este método simplemente no agregue nada al archivo de configuración, pero cada vez que descargue con el plugin su sesión en el sitio de Picta se cerrará y deberá iniciarla de nuevo para ver el contenido. Si no agrega ese argumento por los scripts o manualmente con el token actualizado no verá un error desde FDM para actualizarlo, pero le ocurrirá lo antes mencionado.

Al igual si ya configuró el argumento de token pero no desea usarlo más pués elimine de su archivo de configuración la línea:  
`--extractor-args "picta:token=<token>"`

### Obtiene el error: `This video is DRM protected`

Puede encontrarse este error a la hora de descargar algún vídeo y significa que el contenido está protegido digitalmente y encriptado, este tipo de contenido no es posible descargarlo con las librerías de YT-DLP ya que ellos defienden que así debe ser y así será por un tema de derechos de autor, así que los contenidos de [Picta](https://www.picta.cu) que se encuentren en este estado han sido protegidos por **PICTA** sea cual sea la fuente de estos y no hay nada más que hacer con eso.
