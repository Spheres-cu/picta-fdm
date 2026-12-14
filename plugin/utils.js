function convertUploadDate(upload_date) {
  // Extract year, month, and day from the string
  const upld_date = new String (upload_date)
  const year = upld_date.substring(0, 4);
  const month = upld_date.substring(4, 6);
  const day = upld_date.substring(6, 8);

  // Create a Date object (note: months are 0-indexed in JavaScript)
  const date = new Date(`${year}-${month}-${day}T00:00:00Z`);

  // Convert to ISO 8601 format (YYYY-MM-DDTHH:MM:SSZ)
  const iso8601 = date.toISOString();

  // Convert to RFC 2822 format (EEE, dd MMM yyyy HH:mm:ss GMT)
  const rfc2822 = date.toUTCString();

  return {
    iso8601: iso8601,
    rfc2822: rfc2822,
    dateObject: date  // optional: return the Date object as well
  };
}

function mapEntries(items) { 
  if (Array.isArray(items) && items.every(item => item.entries)) {
    let entries = [];
    items
    .filter(item => item.title && !/\bShorts\b/i.test(item.title))
    .map((item) => {
      entries = entries.concat(item.entries);
    });
    return entries;
  }
  return items;
}

function parseYTentries(entries) {
  if (Array.isArray(entries)) {
    let arrays = entries.filter(item => item.title && !/\[(?:Private|Deleted) video\]/i.test(item.title))
    return arrays;
  }
  return entries;
}

function detectOSFromUserAgent(userAgent) {
  const ua = new String(userAgent).toLowerCase();

  // Windows detection
  if (ua.includes('windows nt 10.0'))
    return 'Windows';

  // macOS detection
  if (ua.includes('macintosh') || ua.includes('mac os x'))
    return 'macOS';

  // Linux detection
  if (ua.includes('linux'))
    return 'Linux';

  // Default unknown
  return 'Unknown';
}

function isSupportedBrowser(browser) {
  const SupportedBrowsers = [/(?:brave|firefox|chrome|chromium|edge|opera|safari|vivaldi|whale)/i]
  return SupportedBrowsers.some(pattern => pattern.test(browser));
}

function Pythonlog(obj) {
  let errLog = String(obj.errorOutput)
  // let outputLog = String(obj.output)
  if (errLog.length)
    console.log("Python error log:", errLog);

  // if (outputLog.length)
  //   console.log("Python output log:", outputLog);
}

function parseErrorMessage(log, options = {}) {
  const {
    removePrefix = true,
    removeCausedBy = true,
    removeReportSection = true
  } = options;

  if (!log.startsWith('ERROR:')) {
    return String(log);
  }

  let message = String(log);

  // Remove the ERROR prefix with service and identifier
  if (removePrefix) {
    message = message.replace(/\bERROR:\s*\[[^\]]+\]\s*[^:]+:\s*/, '');
  }

  // Clean up
  if (removeCausedBy) {
    message = message.split(' (caused by')[0];
  }

  if (removeReportSection) {
    message = message.split('; please report')[0];
    message = message.split(' please report')[0];
  }

  message = message.replace(/\s*\(caused by.*$/, '');
  message = message.replace(/\s*Failed to download MPD manifest:\s*/, '');
  message = message.replace(/\s*Failed to download m3u8 information:\s*/, '');
  message = message.replace(/\s*Unable to download JSON metadata:\s*/, '');
  message = message.replace(/\s*This video is available in\s*.*\./,'.');
  message = message.replace(/:\s*$/, '');
  message = message.trim();

  return message;
}

function AdditionalActionsRequired (ErrorMessage) {
  let PictaError = false;
  let YTError = false;
  let AdditionalMessage = '';

  const PictaErrors = new Map([
    ['login', /This video is only available for registered users/i],
    ['netrc', /\berror:\s*\.netrc, netrc command and username\/password are mutually exclusive options/i],
    ['token', /The user token is invalid or expired/i]
  ]);
  
  const PictaMessages = {
    login: "Error: " + ErrorMessage + "<br> \
    Picta-FDM:<br><font color='red'>Necesita configurar sus credenciales de acceso a Picta, vea:</font><br> \
    <a href='https://github.com/Spheres-cu/picta-fdm/blob/main/README.es.md#instalaci%C3%B3n'> \
    Gu&iacute;a de Instalaci&oacute;n</a>",
    netrc: ErrorMessage + "<br> \
    Picta-FDM:<br><font color='red'>Revise sus credenciales de acceso del archivo .netrc, vea:</font><br> \
    <a href='https://github.com/Spheres-cu/picta-fdm/blob/main/README.es.md#instalaci%C3%B3n'> \
    Gu&iacute;a de Instalaci&oacute;n</a>",
    token: "Error: " + ErrorMessage + "<br> \
    Picta-FDM:<br><font color='red'>Necesita actualizar su token de acceso a Picta, vea:</font><br> \
    <a href='https://github.com/Spheres-cu/picta-fdm/blob/main/README.es.md#el-sitio-picta-cierra-la-sesi%C3%B3n-del-usuario-tras-realizar-descargas-mediante-el-complemento'> \
    El sitio (Picta) cierra la sesi&oacute;n del usuario</a>",
  };

  const YTErrors = new Map([
    ['age', /Sign in to confirm your age/i],
    ['bot', /Sign in to confirm.*not a bot/i],
    ['cookies', /\bERROR:\s*could not find\s*.*cookies database/i]
  ]);

  const YTMessages = {
    age: "Picta-FDM:<br><font color='red'>You need allow add-ons use browser cookies.</font><br> \
    YouTube need confirm you have a allowed age for then content so need check yours cookies session<br> \
    Please initiate session in YouTube with a compatible browser like Firefox, see:<br> \
    <a href='https://github.com/Spheres-cu/picta-fdm#allow-add-ons-use-browser-cookies-for-yt-downloads'> \
    Allow add-ons use browser cookies (for YT downloads)</a>",
    bot: "Picta-FDM:<br><font color='red'>You need allow add-ons use browser cookies.</font><br> \
    YouTube need confirm you are not a bot so need check yours cookies session<br> \
    Please initiate session in YouTube with a compatible browser like Firefox, see:<br> \
    <a href='https://github.com/Spheres-cu/picta-fdm#allow-add-ons-use-browser-cookies-for-yt-downloads'> \
    Allow add-ons use browser cookies (for YT downloads)</a>",
    cookies: "Picta-FDM:<br><font color='red'>You need use a compatible browser for extract cookies.</font> <br> \
    Please, install one and initiate session in YouTube <br>or disabled the option: <b><i>Allow add-ons use browser cookies</i></b>, see:<br> \
    <a href='https://github.com/Spheres-cu/picta-fdm#allow-add-ons-use-browser-cookies-for-yt-downloads'> \
    Allow add-ons use browser cookies (for YT downloads)</a>"
  };

  YTErrors.forEach((value, key) => {
    if (value.test(ErrorMessage)) {
      YTError = true;
      AdditionalMessage = YTMessages[key];
    }
  });

  if (!YTError) {
    PictaErrors.forEach((value, key) => {
      if (value.test(ErrorMessage)) {
        PictaError = true;
        AdditionalMessage = PictaMessages[key];
      }
    });
  };

  return {
    IsPictaError: PictaError,
    IsYoutubeError: YTError,
    AdditionalMessage: AdditionalMessage
  }
}

function UrlSource(url){
  const SupportedSource = [
    /^https?:\/\/(?:www\.)?picta\.cu\/(?:medias|movie|documental|musical|short)\/(?<id>[\da-z-]+)(?:\?playlist=(?<playlist_id>[\da-z-]+))?/i,
    /^https?:\/\/(?:www\.)?picta\.cu\/search\/(?<query>[^?#&]+)?/i,
    /^https?:\/\/(?:www\.)?picta\.cu\/serie\/(?<query>[^?#&]+)?/i,
    /^https?:\/\/(?:www\.|m\.|music\.)?youtube\.com\/watch\?v=[\w-]+/i,
    /^https?:\/\/(?:www\.|m\.|music\.)?youtube\.com\/playlist\?list=[\w-]+/i,
    /^https?:\/\/(?:www\.|m\.|music\.)?youtube\.com\/channel\/[\w-]+/i,
    /^https?:\/\/(?:www\.|m\.|music\.)?youtu\.be\/[\w-]+/i,
    /^https?:\/\/(?:www\.|m\.|music\.)?youtube\.com\/(?:results|search)\?([^#]+&)?(?:search_query|q)=(?:[^&]+)(?:[&#]|$)/i,
    /^https?:\/\/music\.youtube\.com\/browse\/[\w-]+/i,
    /^https?:\/\/(?:www\.|m\.)?facebook\.com\/[^/]+\/videos\/[\dA-Za-z]+(?:\/)?$/i,
    /^https?:\/\/(?:www\.|m\.)?facebook\.com\/video\.php\?v=\d+(?:&.*)?$/i,
    /^https?:\/\/(?:www\.|m\.)?facebook\.com\/reel\/\d+(?:\/)?$/i,
    /^https?:\/\/(?:www\.|m\.)?facebook\.com\/watch\/live\/\?v=\d+(?:&.*)?$/i,
    /^https?:\/\/(?:www\.|m\.)?facebook\.com\/[^/]+\/posts\/[\dA-Za-z]+(?:\/)?$/i,
    /^https?:\/\/(?:www\.|m\.)?facebook\.com\/share\/[^/]+\/[\dA-Za-z]+(?:\/)?$/i,
    /^https?:\/\/(?:www\.|m\.)?facebook\.com\/story\.php\?story_fbid=[\dA-Za-z]+(?:&.*)?$/i,
    /^https?:\/\/(?:www\.|m\.)?facebook\.com\/permalink\.php\?story_fbid=[\dA-Za-z]+(?:&.*)?$/i,
    /^https?:\/\/(?:www\.|m\.)?facebook\.com\/groups\/[^/]+\/permalink\/\d+(?:\/)?$/i,
    /^https?:\/\/(?:www\.|m\.)?facebook\.com\/watch\/\?v=\d+(?:&.*)?$/i
  ];

  const YTpatterns = SupportedSource.slice(3, SupportedSource.length)
  const isSupportedSource = SupportedSource.some(pattern => pattern.test(url));
  const isYoutubeUrl = YTpatterns.some(patterns => patterns.test(url))

  return {
    isSupportedSource: isSupportedSource,
    isYoutubeUrl: isYoutubeUrl
  }
}

function PossiblySupportedSource(url){
  return /^https?:\/\/(?:www\.|m\.|music\.)?(youtube\.com|youtu\.be|facebook\.com).*$/i.test(url);
}
