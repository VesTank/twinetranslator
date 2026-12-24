# Twine AI Translator (Browser Extension)

## EN

A browser extension for translating **Twine** interactive fiction games on the fly using cloud or local LLMs. Play HTML-based Twine games in your preferred language with context-aware translation, custom glossaries, and built-in caching.

### Features

* **Instant Translation:** Toggle translation on any page running a Twine game via checkbox or the `Alt + T` shortcut.
* **Multiple AI Providers:**
  * **Local Models via Ollama** (`http://localhost:...` — 100% offline and private, no API key required)
  * **Google AI Studio** (Gemini API)
  * **OpenRouter** (Claude, GPT, Llama, Mistral, etc.)
  * **Any OpenAI-compatible API endpoint**
* **Model Fetching:** Automatically detects and lists available models from your selected provider.
* **Glossary & Style Notes:** Define character names, genders, pronouns, and tone rules (e.g., `Alice = Алиса (ж.), обращение на «ты»`) to maintain consistency throughout the game.
* **Translation Cache:** Saves translated passages locally to avoid redundant API calls and speed up gameplay, with a one-click cache reset.

### Installation (Developer Mode)

#### Chrome / Edge / Brave / Yandex
1. Download or clone this repository (`Code` -> `Download ZIP` and unzip it).
2. Open your browser and navigate to `chrome://extensions/`.
3. Enable **Developer mode** (toggle in the top right corner).
4. Click **Load unpacked** and select the folder containing the extension files.
5. Open any Twine game in your browser (local `.html` file or hosted on platforms like itch.io) and press `Alt + T`.

*(Note: To translate local `.html` game files opened from your computer, enable **"Allow access to file URLs"** in the extension's details page).*

#### Firefox
1. Navigate to `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on** and select the `manifest.json` file.

### Configuration

1. Click the extension icon in your browser toolbar.
2. Check **"Translate games (Alt+T on page)"** to enable translation.
3. Choose a **Service** preset or enter a custom **API URL** (e.g., `http://localhost:...` for Ollama).
4. Enter your **API Key** (leave blank for local models).
5. Type the **Model** name manually or select one from the **Available models** dropdown.
6. *(Optional)* Add character rules and terminology into the **Glossary and notes** field.
7. Click **Save**. Use **Clear cache** whenever you update your glossary or switch models.

> **Note for Ollama users:** Ensure Ollama is running and allows cross-origin requests from the browser (`OLLAMA_ORIGINS="*"`).

### License

Copyright (c) 2026 **VesTank**. See the [LICENSE](LICENSE) file for full details.

You are free to use, copy, modify, and distribute this software, provided that you:
* Clearly credit **VesTank** and include a link to the [original repository]([https://github.com/VesTank/twinetranslator]) in your README or project description.
* Keep the original copyright notice in the source files.
* Do not present the work as your own or imply endorsement by the original author.

## RU

Браузерное расширение для перевода игр на движке **Twine** на лету с помощью облачных или локальных языковых моделей. Проходите текстовые игры на нужном языке с учетом контекста, пользовательского глоссария и локального кэширования.

### Возможности

* **Мгновенный перевод:** Включается и отключается на любой странице с игрой через галочку в меню или горячую клавишу `Alt + T`.
* **Поддержка разных ИИ-провайдеров:**
  * **Локальные модели через Ollama** (`http://localhost:...` — полностью офлайн, без API-ключа)
  * **Google AI Studio** (Gemini API)
  * **OpenRouter** (Claude, GPT, Llama, Mistral и другие)
  * **Любые OpenAI-совместимые API**
* **Автоподгрузка моделей:** Позволяет выбрать доступную модель из выпадающего списка или вписать название вручную.
* **Глоссарий и пометки:** Позволяет задать имена персонажей, их пол и стиль обращения (например, `Alice = Алиса (ж.), обращение на «ты»`), чтобы перевод сохранял единый стиль.
* **Кэширование перевода:** Сохраняет уже переведенные фрагменты, чтобы не тратить токены и время повторно, с возможностью сброса в один клик.

### Установка (Режим разработчика)

#### Chrome / Edge / Brave / Яндекс.Браузер
1. Скачайте или склонируйте этот репозиторий (`Code` -> `Download ZIP` и распакуйте архив).
2. Откройте браузер и перейдите по адресу `chrome://extensions/`.
3. Включите **Режим разработчика** (переключатель в правом верхнем углу).
4. Нажмите **Загрузить распакованное расширение** и выберите папку с файлами проекта.
5. Откройте любую Twine-игру в браузере (локальный `.html` файл или страницу на itch.io) и нажмите `Alt + T`.

*(Примечание: для перевода локальных `.html` файлов с диска включите опцию **«Разрешить открывать локальные файлы по ссылкам»** на странице настроек расширения в браузере).*

#### Firefox
1. Перейдите по адресу `about:debugging#/runtime/this-firefox`.
2. Нажмите **Загрузить временное дополнение** и выберите файл `manifest.json`.

### Настройка

1. Нажмите на иконку расширения на панели браузера.
2. Поставьте галочку **«Переводить игры (Alt+T на странице)»**.
3. Выберите **Сервис** из списка или укажите **Адрес API** вручную (например, `http://localhost:...` для Ollama).
4. Введите **API-ключ** (для локальных моделей поле можно оставить пустым).
5. Укажите название **Модели** вручную или выберите из списка **Доступные модели**.
6. *(Опционально)* Заполните поле **Глоссарий и пометки** для корректного перевода имен и терминов.
7. Нажмите **Сохранить**. При изменении глоссария или смене модели используйте кнопку **Очистить кэш**.

> **Примечание для пользователей Ollama:** Убедитесь, что Ollama запущена и разрешает кросс-доменные запросы из браузера (переменная среды `OLLAMA_ORIGINS="*"`).

### Лицензия

Copyright (c) 2026 **VesTank**. Полный текст доступен в файле [LICENSE](LICENSE).

Вы можете свободно использовать, копировать, изменять и распространять данное программное обеспечение при соблюдении следующих условий:
* Обязательное указание авторства **VesTank** и ссылки на [оригинальный репозиторий]([https://github.com/VesTank/twinetranslator]) в README или описании вашего проекта.
* Сохранение оригинального уведомления об авторских правах в исходных файлах.
* Запрет на выдачу проекта (или его частей) за свою собственную разработку, а также на любые намеки на официальное одобрение вашей версии автором.
