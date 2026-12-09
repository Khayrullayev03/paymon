/* Загружается первым. Даёт файлам одну проверку зависимостей вместо «молчаливого» выхода:
 *
 *   if (!window.need("main.js", "PORTFOLIO", "FX", "I18N")) return;
 *
 * Если чего-то нет (файл не подключён, подключён не в том порядке или упал с ошибкой),
 * в консоли браузера появится понятное сообщение, а не просто пустой раздел. */
(function () {
  "use strict";

  // Кто что объявляет: подсказка в сообщении об ошибке
  const FILES = {
    I18N: "js/i18n.js",
    PORTFOLIO: "js/data.js",
    ASCII_LOGO: "js/ascii-logo.js",
    FX: "js/fx.js",
    SOUND: "js/sound.js",
    BG: "js/background.js",
    SCENES: "js/scenes.js",
    ICONS: "js/icons.js",
    APP: "js/main.js",
    OFFICE: "js/office.js",
    WORLD_MAP: "js/worldmap.js",
    WORLD_MAP_LARGE: "js/worldmap.js",
    GEO: "js/geo.js",
  };

  window.need = function need(file, ...names) {
    const missing = names.filter((name) => !window[name]);
    if (missing.length) {
      const list = missing.map((name) => `${name} (${FILES[name] || "?"})`).join(", ");
      console.error(`[portfolio] ${file} не запущен: нет ${list}. Проверьте, что эти файлы подключены в index.html выше ${file} и загрузились без ошибок.`);
    }
    return missing.length === 0;
  };
})();
