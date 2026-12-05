# Picta-FDM

[![en readme](https://img.shields.io/badge/readme-en-red?logo=readme&logoColor=red&label=readme)](https://github.com/Spheres-cu/picta-fdm#picta-fdm)
[![es leeme](https://img.shields.io/badge/readme-es-brightgreen?logo=readme&logoColor=brightgreen&label=leeme)](https://github.com/Spheres-cu/picta-fdm/blob/main/README.es.md#picta-fdm)

![GitHub Release](https://img.shields.io/github/v/release/Spheres-cu/picta-fdm?logo=refinedgithub&logoColor=FFFFFF)
![GitHub Downloads (all assets, all releases)(https://img.shields.io/badge/downloads-green?logo=github&logoColor=1f1f23&labelColor=fbfbfb&color=brightblue)](https://img.shields.io/github/downloads/Spheres-cu/picta-fdm/total)
![GitHub License](https://img.shields.io/github/license/Spheres-cu/picta-fdm)
![GitHub Repo stars](https://img.shields.io/github/stars/Spheres-cu/picta-fdm)

![Picta-fdm Logo](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/logo-miniaturas.png?raw=true)

[![Free Download Manager](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/fdm_1.png?raw=true)](https://www.freedownloadmanager.org/ "Free Download Manager")

Provides support for downloading videos from [www.picta.cu](https://picta.cu) and [Youtube](https://www.youtube.com) it is a Add-on for [Free download Manager](https://www.freedownloadmanager.org/).

Based on [picta-dl](https://github.com/oleksis/picta-dl) video downloader for Picta.cu and [yt-dlp](https://github.com/yt-dlp/yt-dlp)

## Install

1. Download the latest [release](https://github.com/Spheres-cu/picta-fdm/releases/latest).

2. Create the configuration file (*config*) for picta-dl (if yt-dlp folder don't exists you must create it):

    *On  Windows:*

    ```text
    %AppData%\yt-dlp\config
    ```

    *On Linux:*

    ```text
    ~/.config/yt-dlp/config
    ```

    - *And the config file must be have:*

    ```text
    # User and password
    -u <your_picta_user>
    -p <your_picta_password>
    ```
  
   ~~if you configured a *.netrc* credential please **remove it from config file** due to a Security vulnerability [CVE-2026-26331](https://nvd.nist.gov/vuln/detail/CVE-2026-26331) is no longer recommended.~~

    **OR**

    **<ins>Recommended</ins>**

    *use .netrc credential:*

    *create in %USERPROFILE% (Windows) the file .netrc and put:*

    ```text
    machine <extractor> login <login> password <password>
    ```

    *where:*

    ```text
    - extractor = picta
    - login = your picta user
    - password = your picta password
    ```

    *and add to config just only:*

    ```text
    --netrc
    ```

    *This script can create the file with the credential:*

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

   *Create a file for example: "create_netrc_file.cmd",  put the above code and execute in a windows console.*

   *On Linux the same but in ```~/.netrc``` file you can create the credentials.*

3. Install the picta-fdm.fda using from plugin menu: *install from file* option in Free Download Manager.

## Requirements

1. Python 3.11 or above
   > If you don't have Python installed in your system Free Download Manager get you the option for install it.

2. Free Download Manager latest version

3. A JavaScript runtime: [Deno](https://docs.deno.com/runtime)

   > If you don't have already installed Deno in your system Free Download Manager get you the option for install it.

## Usage

1. Enter to [www.picta.cu](https://www.picta.cu) with your account
2. Search for the content you wish to download.
3. Copy a link of the video of your choose.
4. Paste the link in to FDM.
5. Select what to download and where in the download windows of FDM.

### Optional downloads

Since version 1.1.4 you can download personal playlist and search results:

#### For personal playlist download you must first create one

- From the page of the video:

1. Click on the three dots in the down right corner
2. Click on `Agregar a lista de reproducción` make a new if don't exists and add the video.\
![Picta-fdm usage](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/add_playlist.png?raw=true)
3. After finish of add all you wanted videos goto `Mis listas` in your profile in the up right corner.
4. Play some of you playlist video and copy the url from the browser address bar.\
![Picta-fdm usage](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/run_playlist.png?raw=true)
5. Paste the copy url in FDM.

#### For download searchs results

1. Create a url with this format: `https://www.picta.cu/search/<query>` where query is you search param.
2. Paste the created url in FDM.

**Examples of searches urls:**

```text
"https://www.picta.cu/search/*House of the Dragon S01*"
"https://www.picta.cu/search/smallville"
"https://picta.cu/search/*The Long Halloween*"
"https://www.picta.cu/search/*The last of us S0*"
"https://www.picta.cu/search/*What if* 3x"
"https://www.picta.cu/search/*Super Mario La pelicula"
"https://www.picta.cu/search/*Superman*"
```

#### Search for series

1. Create a url with this format: `https://www.picta.cu/serie/<query>` where query is the search param of the series.
2. Paste the create url in FDM.

> In this search method try to pass the exact series name or a pattern between  ** avoiding pronouns like: *the,of,a, etc.*

**Examples of series search urls:**

```text
"https://picta.cu/serie/*House Dragon*"
"https://picta.cu/serie/Gravity falls"
"https://picta.cu/serie/56 días"
```

You will see a video playlist of your previous search.

Have fun, download, good luck, give me a star! :wink:

![Picta-fdm usage](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/usage_01.png?raw=true)

![Picta-fdm usage](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/usage_02.png?raw=true)

![Picta-fdm usage](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/usage_03.png?raw=true)

## Screenshots

![Picta-fdm screenshots](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/00_download_playlist.png?raw=true)

![Picta-fdm screenshots](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/01_download_playlist.png?raw=true)

![Picta-fdm screenshots](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/02_download_playlist.png?raw=true)

## Troubleshooting

### HTTP Error 404: Not Found (for Picta downloads)

Some media playlist can have error like "Not Found". This can be because the content of the media was erase or for some error  when was uploaded to [www.picta.cu](https://www.picta.cu). That case you will see a error message: "Error HTTP Error 404: Not Found"

![Picta-fdm troubleshooting](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/HTTP_Error_404_Not_Found.png?raw=true)

### Plugin signature troubleshooting

If get some error based in the plugin signature you can activate the dev mode, this mode permit the execution of the plugin without the API 9 restrinction.

![Picta-fdm dev mode](https://github.com/Spheres-cu/picta-fdm/blob/main/.pictures/dev_mode_en.png?raw=true)

### Allow add-ons use browser cookies (for YT downloads)

Sometimes you can get HTTP Error 403 or 429 from Youtube because the requests rate limit or overuse of the amount of downloads without a user account, but if you activate the option of "Allow add-ons to use web browser cookies" in the add-ons section you can avoid that's problem, but be careferul with the rate limit and amount of download  because your account in YT can be bloqued for certain time or permanent.

For the use of the web browser cookies don't work well in chromium-based browser in Windows so I recommend use firefox instead.

With Linux in almost any web browser work that's feature: brave, firefox, chrome, chromium, edge, opera, safari, vivaldi, whale.

### The site (Picta) close the user session after downloads with the plugin

For resolve this issue see: [El sitio (Picta) cierra la sesión del usuario...](https://github.com/Spheres-cu/picta-fdm/blob/main/README.es.md#el-sitio-picta-cierra-la-sesi%C3%B3n-del-usuario-tras-realizar-descargas-mediante-el-complemento)
