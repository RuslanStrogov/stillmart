# StillMart

<div align="center">

**Легаси-интернет-магазин / витрина-каталог на Drupal 8.2.3, восстановленный из резервного архива.**

![Drupal](https://img.shields.io/badge/Drupal-8.2.3-0678BE?logo=drupal&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-7.1-777BB4?logo=php&logoColor=white)
![MariaDB](https://img.shields.io/badge/MariaDB-10.4-003545?logo=mariadb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)
![Status](https://img.shields.io/badge/status-legacy%20snapshot%20%C2%B7%20frozen-lightgrey)
![License](https://img.shields.io/badge/license-GPL--2.0-blue)

</div>

---

## 📑 Оглавление

- [🏛 Экспонат: какая была веб-разработка в 2016 году](#-экспонат-какая-была-веб-разработка-в-2016-году)
- [Что это](#-что-это)
- [Текущее состояние проекта](#-текущее-состояние-проекта)
- [Функциональность](#-функциональность)
- [Как это устроено](#-как-это-устроено)
- [Стек и версии](#-стек-и-версии)
- [Структура репозитория](#-структура-репозитория)
- [База данных: два дампа](#-база-данных-два-дампа)
- [Миграция товаров EPN](#-миграция-товаров-epn)
- [Кастомные модули](#-кастомные-модули)
- [Тема оформления](#-тема-оформления)
- [Быстрый старт (Docker)](#-быстрый-старт-docker)
- [Известные проблемы и ограничения](#-известные-проблемы-и-ограничения)
- [Безопасность](#-безопасность)
- [Документация в репозитории](#-документация-в-репозитории)
- [Лицензия](#-лицензия)

---

## 🏛 Экспонат: какая была веб-разработка в 2016 году

Этот репозиторий сохранён как **исторический экспонат** — легаси-слепок интернет-магазина и технологий 2016 года, а не действующий продукт.

- **Drupal 8.2.3** — одна из первых стабильных «восьмёрок»: ещё Twig-шаблоны нового образца, но Service Container/плагины только формируются, `core/lib/Drupal.php` фиксирует `VERSION = '8.2.3'`, `composer.json` тянет зависимости через `wikimedia/composer-merge-plugin`, а не обычным Composer-подходом Drupal 9+.
- **PHP 7.1 и MySQL/MariaDB utf8** — типовой стек хостинга 2016 года; `vendor/` и `core/` лежали в репозитории вместе с кодом сайта (сегодня это Composer-only деплой).
- **Search API + Database backend** вместо Elasticsearch: индекс `default_index`, View `tags_search` на `search_api_index_default_index`, фасет `tags` (Facet API), Masonry-сетка (`masonry_views`), бесконечная прокрутка (`views_infinite_scroll`).
- **Views 8.x (ранние)** и миграции — **Migrate API** в связке с `migrate_plus`/`migrate_tools`: SQL-плагины `SqlBase` читают внешние таблицы `rupproduct`/`ruimages`, `prepareRow()` вырезает теги из названий товаров и раскладывает по словарю `product_tags`.
- **Монетизация партнёрскими CPA-ссылками**: ссылка карточки вела на `/go` (node/4), а шаблон `page--node--4.html.twig` делал JS-редирект на Alipromo → AliExpress.
- **Тема на Bootstrap 3 + LESS**: саб-тема `stillmart` на базе `bootstrap`, исходники LESS компилировались `less.min.js` прямо в браузере, а пользовательские JS/CSS того времени собирались вручную (Owl Carousel, Isotope, SlimMenu, Ionicons).
- **Docker только начинался**: `deploy/` — `mariadb:10.4` + `php:7.1-fpm` + `nginx:alpine`, поднятый спустя годы во время восстановления, а в 2016-м это был MAMP/OpenServer.

> Код и дампы лежат как есть (с обезличиванием секретов), чтобы сохранить аутентичный срез технологий того времени.

---

## 🧾 Что это

**StillMart** — сайт-каталог товаров (интернет-магазин) на **Drupal 8.2.3**, в котором товары импортировались из внешних таблиц (`rupproduct` / `ruimages`), индексировались встроенным поиском **Search API (Database)** и выводились на витрину masonry-сеткой с фильтром по тегам. Переход на товар осуществлялся через партнёрский редирект-скрипт (CPA-ссылка AliExpress).

Проект существовал в 2016 году, затем был потерян и **14.12.2026 восстановлен из архива** рабочей машины (`F:\Backup\Backup.zip` → `Documents/sites.zip` → `sites/stillmart`). Репозиторий содержит **один коммит** — полный слепок кода, дампов БД, Docker-развёртывания и заметок о восстановлении (`docs/REVIVAL-NOTES.md`).

> Это **не готовый к продакшену продукт**, а зафиксированный снимок легаси-проекта: код и данные целы, но стек устарел (Drupal 8.2.3 / PHP 7.1 не поддерживаются), часть кастомных доработок не завершена, а конфигурация содержит секреты из исходного бэкапа.

---

## 🚦 Текущее состояние проекта

| Аспект | Состояние |
|--------|-----------|
| Код сайта | ✅ Полный (ядро Drupal 8.2.3, `vendor/`, `core/`, контриб-модули, кастомный код, тема) |
| База данных | ✅ Есть рабочий дамп с контентом — `stillmart.sql` (4516 товаров, 4037 тегов) |
| Витрина/поиск | ⚠️ Настроены в БД (Views + Search API + facet), но не проверялись на живом запуске в 2026 |
| Миграция EPN | ⚠️ Код есть, исходные таблицы (`rupproduct`, `ruimages`) и соединение `upgrade` в дамп не входят → повторный запуск «как есть» невозможен |
| Кастомный модуль `terms_catalog` | ❌ Незавершённый эксперимент (несоответствия имён хуков/библиотек) |
| Шаблоны темы | ⚠️ `page.html.twig` — демо-вёрстка с захардкоженными ссылками; `page--node--4.html.twig` содержит невалидный Twig |
| Docker-развёртывание | ✅ Описано в `deploy/` и `docs/REVIVAL-NOTES.md` (локально: `127.0.0.1:8091`) |
| Тесты / CI | ❌ Отсутствуют |
| Устаревание стека | ❌ Drupal 8.2.3 (EOL), PHP 7.1 (EOL), Debian stretch (EOL) |

---

## ⚙️ Функциональность

### 1. Каталог товаров

- Тип материала **Product** (`product`) с полями:
  - `field_product_sku` — артикул (строка 255);
  - `field_product_price` — цена (`decimal(10,2)`);
  - `field_product_image_url` — ссылки на изображения (`string_long`, неограниченное число);
  - `field_product_image` — локальные изображения (image, неограниченное число; в дампе не заполнено);
  - `field_product_tags` — ссылки на термины словаря **Product tags** (`product_tags`);
  - `body`.
- В рабочем дампе: **4516 товаров** (язык контента `en`, названия на русском — результат автоперевода при импорте), **4037 терминов** `product_tags`.
- Демо-контент: 3 статьи (`article`) и 1 служебная страница (`page`) на русском.

### 2. Витрина и поиск (Views + Search API)

- Индекс **Default content index** (`search_api.index.default_index`) на сервер-бэкенде **Database** (`search_api.server.default_server`, `search_api_db`).
- View **Tags Search** (`views.view.tags_search`):
  - страница **`/t`** — назначена главной страницей сайта (`system.site` → front: `/t`);
  - источник — индекс Search API, стиль вывода **Masonry** (`masonry_views`), строка — поля (`fields`);
  - по 10 элементов, пагинатор **infinite scroll** (`views_infinite_scroll`, автоподгрузка);
  - поля: `field_product_image_url`, `title`, `field_product_sku`, `field_product_price`, `field_product_tags_name`;
  - ссылка на товар переписывается как `/go/{{ field_product_sku }}`.
- **Фасетный фильтр «Tags»** (`facets.facet.tags`): виджет `links`, оператор `AND`, счётчики; блок `block.block.tags` выведен в регион `content` темы `stillmart`. Источник фасета — страница `views_page:tags_search__search_index`.
- View **Tags** (`views.view.tags`): страница **`/ttt/%`** — список материалов по термину (артикулы, статьи), таблица/поля, 25 на страницу.
- Доп. поисковые модули в `modules/contrib`: `search_api`, `search_api_db`, `search_api_solr`, `facets`, `facets_pretty_paths`, `rest_facets`, `search_api_views_taxonomy`.

### 3. Партнёрский редирект (`/go`)

- Узел `node/4` («Redirect page») имеет алиас **`/go`** (`url_alias`).
- Для него сделана отдельная тема шаблона `themes/stillmart/templates/system/page--node--4.html.twig` с JavaScript-редиректом на CPA-ссылку **alipromo.com** (переход на страницу товара AliExpress).
- Ссылки в витрине формируются как `/go/<SKU>` (rewrite в view `tags_search`), что не совпадает с алиасом `/go` — см. [Известные проблемы](#-известные-проблемы-и-ограничения).

### 4. Импорт товаров (модуль `migrate_epn`)

- Две миграции Drupal Migrate API (`migrate_plus` + `migrate_tools`), группа **EPN Product Import**:
  - `product` — товары из таблицы `rupproduct` (`id`, `name`, `price`), изображения из `ruimages`, теги — по словам названия;
  - `product_term` — термины словаря `product_tags`.
- Подробнее — в разделе [Миграция товаров EPN](#-миграция-товаров-epn).

### 5. Локализация

- Языки: **en** (по умолчанию) и **ru**; модули `language`, `locale`, `content_translation`.
- Товары импортированы как `en`, статьи и страницы — `ru`.
- Необычная настройка `language.negotiation`: источник URL — `domain` с «доменами» `ru`/`en` (не рабочие URL-префиксы) — осталась от экспериментов.

### 6. SEO и аналитика

- `metatag` (+ `metatag_open_graph`, `metatag_twitter_cards`, `metatag_facebook`, `metatag_google_plus`, `metatag_dc`, `metatag_verification`), `pathauto` (шаблон для терминов: `t/[term:name]`), `redirect`, `robotstxt`, `sitemap`, `subpathauto`.
- Google Analytics: аккаунт `UA-88491489-1` с исключением `node/*/*`, `/admin*` и т. д.

### 7. Администрирование и разработка

- Включены (83 модуля в `core.extension`): `admin_toolbar`, `ckeditor`, `colorbox`, `composer_manager`, `coffee`, `ctools`, `devel` + `kint`, `field_ui`, `restui`, `lazyloader`, `libraries`, `masonry`, `views_infinite_scroll`, `views_taxonomy_term_name_depth`, `toolbar_visibility`, `tvi`, `votingapi`, `pathauto`, `pathologic` и др.
- В `modules/contrib` также лежат модули, не входящие в активный набор (например `domain`, `feeds`, `tmgmt`, `currency`, `plugin`, `image_url_formatter`, `sitemap` и др.) — исторический «склад» проекта.

### 8. Экспериментальный `terms_catalog`

- Кастомный Views-стиль **Portfolio** (`@ViewsStyle id="portfolio"`), CSS/JS masonry и фильтр по терминам таксономии (`js/portfolio.js`, `js/mansonry.js`, шаблон `terms_catalog.html.twig`), интеграция с `infiniteScrollComplete`.
- Тестовый маршрут `/tags` → контроллер `ExampleController::content()` (возвращает «Hello World!»).
- Модуль выглядит как **незаконченная заготовка**: функции названы с префиксом `portfolio_*` вместо `terms_catalog_*`, библиотека подключается как `portfolio/mansonry` (а объявлена `terms_catalog/mansonry`), `portfolio.html.twig` отсутствует, контроллер лежит в namespace `Drupal\example`. Не включён в активные модули дампа.

### 9. Черновик XML-импорта

- `Importsql-README.txt` — заметки по загрузке XML-дампов (`LOAD XML INFILE ... ROWS IDENTIFIED BY '<offer>'`) в таблицы `product`, `images`, `ruimages` через MySQL/MAMP. Вне Drupal, историческая шпаргалка.

---

## 🏗️ Как это устроено

```mermaid
flowchart LR
    subgraph Импорт
        A1[rupproduct / ruimages<br/>внешние SQL-таблицы] -->|migrate_epn:<br/>product, product_term| B[(Drupal БД<br/>stillmart8)]
    end

    subgraph Drupal
        B --> C[Content: product<br/>SKU, цена, image_url, tags]
        C --> D[Search API индекс<br/>default_index · БД-бэкенд]
        D --> E[View tags_search<br/>Masonry + infinite scroll]
        B --> F[View tags<br/>/ttt/%]
        B --> G[Фасет: Tags<br/>блок в content]
        G --> E
    end

    E -->|ссылка /go/SKU| H[Редирект-страница node/4<br/>· /go · JS → alipromo CPA]
    H --> I[Страница товара<br/>AliExpress]
    E -. главная страница .-> J["/t"]
```

**Поток посетителя:** главная `/t` (view `tags_search`) → masonry-сетка карточек товаров из индекса Search API → фильтр по тегам через фасет в блоке `Tags` → клик по карточке → `/go/...` → JS-редирект на партнёрскую ссылку AliExpress.

---

## 🧱 Стек и версии

| Компонент | Версия / детали |
|-----------|-----------------|
| CMS | Drupal **8.2.3** (`core/lib/Drupal.php`: `const VERSION = '8.2.3'`) |
| Требования ядра | PHP `>=5.5.9` (по `core/composer.json`), фактически запускается на PHP 7.1 |
| PHP в Docker | `php:7.1-fpm` (Debian stretch, apt переключён на `archive.debian.org`), расширения: gd, pdo_mysql, mysqli, mbstring, zip, xml, dom, simplexml, tokenizer, curl, opcache |
| БД | MariaDB 10.4 в Docker (`--sql-mode=""`, `utf8`), дампы сделаны на MySQL 5.5/5.7 |
| Веб-сервер | nginx:alpine, `try_files ... /index.php?q=$uri&$args`, `client_max_body_size 64M` |
| Composer | `drupal/drupal` project, `composer/installers`, `wikimedia/composer-merge-plugin`, `drupal/console ~1.0`; в `composer.lock` 275 пакетов; `vendor/` лежит в репозитории |
| Тема | `stillmart` — саб-тема `bootstrap` (Bootstrap 3), LESS + jQuery, на базе HTML-шаблона **Otto** |
| Фронтенд-библиотеки | jQuery, Masonry 4, Owl Carousel, Isotope, Slimmenu, Ionicons, MyFonts (Raleway/Montserrat/Open Sans через Google Fonts по HTTP) |
| Локализация | ru / en (`language`, `locale`, `content_translation`) |

---

## 📁 Структура репозитория

```
stillmart/                     # корень = docroot Drupal
├── core/                      # ядро Drupal 8.2.3 (в репозитории)
├── vendor/                    # Composer-зависимости (в репозитории)
├── modules/
│   ├── contrib/               # 38 контриб-модулей Drupal.org (search_api, facets, migrate_plus, …)
│   ├── composer_manager/
│   └── stillmart/             # кастомные модули
│       ├── migrate_epn/       #   импорт товаров и тегов из SQL (Migrate API source plugins)
│       └── terms_catalog/     #   экспериментальный Views-стиль «Portfolio» + тестовая страница
├── themes/
│   ├── bootstrap/             # базовая тема Bootstrap 3
│   └── stillmart/             # рабочая тема: css/, js/, fonts/, images/, less/,
│                              # templates/system/{html,page,page--node--4}.twig,
│                              # templates/views/views-view-field--…--field_product_image_url.twig
├── sites/default/
│   ├── settings.php           # БД db/stillmart8, user stillmart, trusted_host_patterns
│   ├── default.settings.php
│   └── files/                 # пусто (только .htaccess)
├── deploy/                    # Docker-развёртывание
│   ├── docker-compose.yml     # db (mariadb:10.4) + php (build ./php) + web (nginx:alpine, 127.0.0.1:8091)
│   ├── php/Dockerfile         # php:7.1-fpm, архивный Debian stretch, расширения, php.ini-лимиты
│   └── nginx/default.conf     # vhost на /var/www/stillmart
├── docs/REVIVAL-NOTES.md      # как поднято из архива, правки при развёртывании, учётки
├── console/                   # конфиг Drupal Console (+ chain scripts, sites)
├── otto/                      # исходный HTML-шаблон «Otto» (with AJAX / without AJAX) — донор вёрстки
├── libraries/                 # внешние JS-библиотеки (colorbox, d3, highlightjs, lazysizes, masonry, …)
├── profiles/                  # профили установки (standard/minimal из ядра и т.п.)
├── stillmart.sql              # ДАМП БД с контентом (~98 МБ): 4516 товаров, 4037 тегов, view/facet/migrate
├── stillmart8.sql             # ранний дамп БД (~61 МБ): 3 статьи + redirect-страница, товаров нет
├── Importsql-README.txt       # шпаргалка по XML-импорту во внешние таблицы (MySQL/MAMP)
├── README.txt                 # стандартный README ядра Drupal
├── composer.json / composer.lock
├── index.php, update.php, autoload.php, .htaccess, web.config, robots.txt
├── .idea/                     # IDEA-проект (вне бэкапа, попал в коммит)
└── .gitignore                 # tmp/, sites/default/files/php/, *.log
```

---

## 🗄️ База данных: два дампа

В корне лежат **два разных снимка одной базы `stillmart8`** (оба — 2016 год):

| Файл | Размер | Чем отличается | Содержимое |
|------|--------|----------------|------------|
| **`stillmart.sql`** | ~98 МБ | MySQL dump 5.5.42 (MAMP, OS X), декабрь 2016 (после импорта товаров) | **Полный рабочий слепок**: 110 таблиц; `node` 4516+ строк: **4516 product (en)**, 3 article (ru), 1 page (ru); `taxonomy_term_data`: **4037 product_tags (en)**, 5 tags (ru); `users`: admin (uid 1), `epn` (29), `epn_ru` (30); таблицы полей товара (`node__field_product_*`); `migrate_map_product` — 4516 строк, `migrate_map_product_term` — 4126 строк; `search_api_item` — 4520 строк; view `tags` и `tags_search`, facet `tags`, блок `block.block.tags`, метатеги, pathauto, GA |
| **`stillmart8.sql`** | ~61 МБ | phpMyAdmin dump 4.4.15 (MySQL 5.7.13, PHP 5.6.23), 02.12.2016 | **Ранний слепок до импорта**: 89 таблиц; те же 4 демо-узла (3 статьи «All visible articleeee», «Only 3 tems», «First term only» + страница «Redirect page»), 5 терминов `tags`, 1 файл; поля товара и таблицы миграций ещё отсутствуют (нет `node__field_product_*`), 1 запись в `search_api_item` |

**Что использовать:** для поднятия витрины с товарами — `stillmart.sql`. `stillmart8.sql` — более раннее состояние сайта (базовая настройка Drupal 8 + демо-контент), полезно как «чистая» заготовка.

Ориентиры по объёму контента (`stillmart.sql`):

- товаров: **4516** (все с `langcode = en`, названия — преимущественно русский автоперевод с AliExpress);
- изображения товаров — **внешние ссылки** `http(s)://g0X.a.alicdn.com/...` в `field_product_image_url` (локальная копия `field_product_image` пуста);
- термины: **4037** `product_tags` (теги извлекались из названий товаров по словам), **5** `tags` (статьи);
- пользователи: `admin` (uid 1), `epn` (uid 29, на него миграция назначала автора товаров), `epn_ru` (uid 30).

---

## 🔄 Миграция товаров EPN

Модуль **`modules/stillmart/migrate_epn`** (`Migrate EPN`, пакет «Migration»; зависимости: `migrate`, `migrate_plus`, `migrate_tools`).

### Конфигурация (config/install)

| Миграция | Источник (plugin) | Назначение | Маппинг |
|----------|-------------------|------------|---------|
| `migrate_plus.migration.product` (`id: product`, группа `epn`) | `product` (SQL, key `upgrade`) | `entity:node` | `type=product`, `title=name`, `uid=29`, `field_product_price=price`, `field_product_sku=id`, `field_product_image_url=image_url`, `field_product_tags=tags` |
| `migrate_plus.migration.product_term` (`id: product_term`, группа `epn`) | `product_term` (SQL, key `upgrade`) | `entity:taxonomy_term` | `name=explode(' ', name, limit 100)`, `vid=product_tags` |
| `migrate_plus.migration_group.epn` | группа `EPN Product Import`, `shared_configuration.source.key = migrate`, enforced-зависимость от `migrate_epn` | | |

### Source-плагины

- **`Product`** (`src/Plugin/migrate/source/Product.php`, extends `SqlBase`): читает `rupproduct` (`id`, `name`, `price`); в `prepareRow()`:
  - изображения: `SELECT picture FROM ruimages WHERE id = <id>` → `image_url`;
  - теги: разбивает `name` по пробелам, приводит к нижнему регистру, удаляет символы `[ ] , ' " ( ) ! .`, оставляет слова длиннее 1 символа, ищет существующие термины словаря `product_tags` по `name IN (...)` и пишет их `tid` в `tags`.
- **`ProductTerm`** (`src/Plugin/migrate/source/ProductTerm.php`): читает `rupproduct` (`id`, `name`), тем же разбором слов получает новые (ещё не существующие) теги и отдаёт их одной строкой через пробел для `explode`.

### Ограничения воспроизведения

- Исходные таблицы **`rupproduct`, `ruimages`** в дамп не входят (они жили в отдельной БД).
- Соединения с ключами **`upgrade`** (в миграциях) и **`migrate`** (в группе) в `sites/default/settings.php` не определены — там только `default`.
- Автор товаров — жёстко uid `29` (`epn`), поэтому прод-дамп содержит этого пользователя.
- Результат миграции уже в дампе: `migrate_map_product` (4516), `migrate_map_product_term` (4126).

Чтобы прогнать импорт заново, нужно: поднять/приложить БД с `rupproduct`/`ruimages` (как в `Importsql-README.txt`), описать соединения `$databases['upgrade']` и `$databases['migrate']` (или поправить `key` в YAML), затем `drush migrate-import epn_product` — имена миграций: `product`, `product_term` (`drush ms` покажет список).

---

## 🧩 Кастомные модули

### `modules/stillmart/migrate_epn`

| Файл | Назначение |
|------|------------|
| `migrate_epn.info.yml` | «Import products from EPN sql tables via Drupal 8 migration» |
| `migrate_epn.install` | пустой `hook_install()` (закомментированный пример из migrate_example_advanced) |
| `config/install/migrate_plus.migration.product.yml` | миграция товаров |
| `config/install/migrate_plus.migration.product_term.yml` | миграция тегов |
| `config/install/migrate_plus.migration_group.epn.yml` | группа миграций |
| `src/Plugin/migrate/source/Product.php` | SQL source: `rupproduct` + `ruimages` + теги |
| `src/Plugin/migrate/source/ProductTerm.php` | SQL source: новые теги из `rupproduct.name` |
| `README.txt` | Текст-наследие от `migrate_example_advanced` (wine-пример), к EPN не относится |

### `modules/stillmart/terms_catalog`

| Файл | Назначение |
|------|------------|
| `terms_catalog.info.yml` | `Terms Catalog`, зависимости: `views` |
| `term_catalog.routing.yml` | маршрут `/tags` → `ExampleController::content` (заголовок «Test page») |
| `src/Controller/ExampleController.php` | возвращает `Hello World!` (namespace `Drupal\example`, не `terms_catalog`) |
| `src/Plugin/views/style/Portfolio.php` | Views style plugin `portfolio`: настройки `content_type`, `filterField`, `empty_filter`, `masonry_layout`; список полей-фильтров по taxonomy-полям и список типов материалов |
| `terms_catalog.module` | `hook_theme('portfolio')`, `template_preprocess_portfolio()` — собирает фильтры по терминам, `data-id` строкам, подключает библиотеки; но функции названы `portfolio_*` и рендерят библиотеку `portfolio/mansonry` |
| `terms_catalog.libraries.yml` | библиотеки `portfolio` (`css/portfolio.css`, `js/mansonry.js`, `js/portfolio.js`) и `mansonry` (`css/mansonry.css`, `masonry` + jQuery-зависимости) |
| `templates/terms_catalog.html.twig` | разметка: контейнер, список фильтров, `<ul>` строк (файла `portfolio.html.twig`, на который ссылается theme hook, нет) |
| `js/mansonry.js` | Masonry 4.0.0 (пакетная сборка) |
| `js/portfolio.js` | поведение Drupal: init masonry, клик по фильтру (скрытие/показ карточек), пересчёт masonry, обработка `infiniteScrollComplete` |
| `css/portfolio.scss` (+ `.css`, `.map`), `css/mansonry.scss` (+ `.css`, `.map`) | исходники стилей |

**Статус:** экспериментальная, недоделанная заготовка (см. [Известные проблемы](#-известные-проблемы-и-ограничения)).

---

## 🎨 Тема оформления

- **`themes/stillmart`** — саб-тема `bootstrap` (Bootstrap 3), пакет `Bootstrap`, регионы: `navigation`, `navigation_collapsible`, `header`, `highlighted`, `help`, `content`, `sidebar_first`, `sidebar_second`, `footer`, `page_top`, `page_bottom`.
- `stillmart.info.yml`: библиотека `stillmart/global-styling`.
- `stillmart.libraries.yml`: CSS (Google Fonts по HTTP, `owl.carousel`, `style`, `elements`, `ionicons`, `isotope`, `main`, `sidepanel`, `slimmenu`, `venobox`) и JS (`js/custom/main.js`, `jquery.slimmenu`, `waypoints`, `less.min.js`), зависимости — `core/jquery`, `core/drupal`, `core/jquery.once`, `core/modernizr`, `core/drupalSettings`. Часть библиотек закомментирована.
- `less/` — LESS-исходники Bootstrap-саб-темы (описано в `themes/stillmart/README.md`).
- `images/` — графика демо-шаблона (agency, photography, featured, news, bg, logo, стрелки, loader); `favicon.ico`, `screenshot.png` (дефолтная картинка Bootstrap), `logo.svg`.
- `js/custom/main.js` — инициализация прелоадера, навигации, мобильного slimmenu, элементов; интерактив из HTML-шаблона Otto закомментирован, но `console.log(jQuery/Drupal/drupalSettings)` оставлен.
- **`stillmart.theme`**:
  - `stillmart_theme_suggestions_page_alter()` — добавляет `page__node__<тип>`;
  - `stillmart_page_attachments_alter()` — подключает `stillmart/global-styling`.
- **Шаблоны**:
  - `templates/system/html.html.twig` — стандартная обёртка Bootstrap-саб-темы;
  - `templates/system/page.html.twig` — разметка демо-шаблона **Otto** (прелоадер, mobile-nav с захардкоженными `index01.html`, `works.html`, `project01.html`, …; masthead; sub-nav; featured-panel; share-panel), внутрь которой встроен `{{ page.content }}`; региональные блоки (`page.header`, `page.sidebar_*`, `page.footer`) закомментированы;
  - `templates/system/page--node--4.html.twig` — «Redirect page»: комментарий с пояснением и `<script>window.location = {{…}};</script>` c CPA-ссылкой alipromo; **шаблон невалиден как Twig** (битый комментарий в начале, выражение без кавычек);
  - `templates/views/views-view-fields--tags_search--search_index.html.twig` — стандартный вывод полей строки;
  - `templates/views/views-view-field--tags_search--search_index--field_product_image_url.html.twig` — `<img class="img-responsive" src="{{ output }}">` (картинка товара из `image_url`).
- Папка **`otto/`** в корне — исходный лицензионный HTML-шаблон (две версии: `with AJAX page loading` и `without AJAX`, страницы `index01..07.html`, `works*.html`, `project*.html`, `about.html`, `contact.html`, `pricing.html`, `news.html`, `post.html`, `elements.html`, `error404.html`, `sendcontact.php`, шрифты, стили, less, JS) — использовался как донор вёрстки; сам по себе не работает как часть Drupal.

---

## 🚀 Быстрый старт (Docker)

### Предварительно

- Docker + Docker Compose.
- Репозиторий склонирован целиком (нужны `core/`, `vendor/` и дамп `.sql` — они в репозитории).

### Состав стека (`deploy/docker-compose.yml`)

| Сервис | Образ | Назначение |
|--------|-------|------------|
| `db` | `mariadb:10.4` | БД; `MYSQL_ROOT_PASSWORD=revived`; `--sql-mode=""`, `utf8`/`utf8_general_ci`; volume `db` |
| `php` | сборка `deploy/php/Dockerfile` → `revived-stillmart:php7.1` | PHP 7.1-fpm; тома `..:/var/www/stillmart` |
| `web` | `nginx:alpine` | vhost `deploy/nginx/default.conf`, порт **`127.0.0.1:8091`**, том `..:/var/www/stillmart:ro` |

### Шаги

```bash
# 1. Клонировать репозиторий и перейти в каталог деплоя
git clone https://github.com/RuslanStrogov/stillmart.git
cd stillmart/deploy

# 2. Поднять контейнеры (первая сборка php-образа — на archive.debian.org)
docker compose up -d --build

# 3. Создать базу и пользователя (docker-compose не создаёт БД автоматически)
docker compose exec -T db mysql -uroot -previved -e \
  "CREATE DATABASE IF NOT EXISTS stillmart8 CHARACTER SET utf8 COLLATE utf8_general_ci;
   CREATE USER IF NOT EXISTS 'stillmart'@'%' IDENTIFIED BY 'stillmart';
   GRANT ALL ON stillmart8.* TO 'stillmart'@'%'; FLUSH PRIVILEGES;"

# 4. Импортировать рабочий дамп (с товарами) — из корня репозитория
docker compose exec -T db mysql -uroot -previved stillmart8 < ../stillmart.sql

# 5. Открыть сайт
#    http://127.0.0.1:8091/t      (главная-витрина)
#    http://127.0.0.1:8091/ttt/1  (view Tags по термину)
#    http://127.0.0.1:8091/go     (node/4, redirect-страница)
```

### Учётные данные (из `docs/REVIVAL-NOTES.md` и дампа)

| Что | Значение |
|-----|----------|
| MySQL root (dev) | `root` / `revived` |
| БД / пользователь Drupal | `stillmart8` / `stillmart` / `stillmart` |
| Drupal-администратор | `admin` (uid 1), email `mailbox@stillmart.com`; пароль — хэш в дампе, восстановить/сменить через `drush upwd` или сброс паролем в БД |
| Пользователи миграции | `epn` (uid 29), `epn_ru` (uid 30) |

> Пароли/креды — демонстрационные, из легаси-бэкапа. В любой рабочей копии их нужно сменить.

### Конфигурация, которую правили при подъёме

Из `docs/REVIVAL-NOTES.md`:

1. `sites/default/settings.php`: `$databases['default']['default']` → `host = db`, удалён `unix_socket` (был путь MAMP); блок `$databases['upgrade']` удалён (там оставался MAMP-сокет → `PDOException [2002]` на bootstrap); `$settings['trusted_host_patterns']` дополнен `localhost`, `127.0.0.1` (и `^stillmart$`).
2. Сгенерирован Composer-автолоадер (`composer dump-autoload -o`) — в бэкапе отсутствовал.
3. `deploy/php/Dockerfile`: apt переключён на `archive.debian.org` (Debian stretch EOL), php.ini-лимиты: `memory_limit=256M`, `upload_max_filesize=64M`, `post_max_size=64M`, `max_execution_time=120`.

### Тонкости запуска

- `$config_directories['sync']` в `settings.php` указывает на `sites/default/files/config_.../sync` — **такого каталога в репозитории нет** (папка `files` пуста); синхронизация конфигурации из кода работать не будет до создания/переноса каталога.
- `sites/default/files/` пуст — локальные картинки товаров отсутствуют (в дампе только внешние URL alicdn; после 2016 года они могут не открываться).
- nginx-конфиг рассчитан на корень `/var/www/stillmart`, куда монтируется родительский каталог `deploy` (`..`) — то есть корень репозитория.
- Порт опубликован только на `127.0.0.1:8091` (как в compose).

---

## ⚠️ Известные проблемы и ограничения

### Устаревание стека

- **Drupal 8.2.3** и **PHP 7.1** — EOL; на актуальных PHP 8.x код не запустится без миграции (Drupal 8 → 9/10 + замена API, Twig, Symfony).
- Базовый образ `php:7.1-fpm` и Debian stretch живы только через `archive.debian.org`; `docker-compose.yml` использует `mariadb:10.4` и `nginx:alpine`.
- В библиотеке темы Google Fonts и часть ассетов подключаются по `http://` (mixed content на HTTPS).
- Composer-зависимости из 2016 года (`packagist.drupal-composer.org` в `repositories`), `composer.json` — «drupal/drupal project» с merge-plugin.

### Код и конфигурация

- **`terms_catalog` не завершён**: хуки названы `portfolio_*` (Drupal не увидит их как хуки `terms_catalog`), подключается несуществующая библиотека `portfolio/mansonry` (объявлена `terms_catalog/mansonry`), тема `portfolio` ссылается на отсутствующий `portfolio.html.twig`, контроллер в чужом namespace, маршрут `/tags` отдаёт `Hello World!`. Модуль не включён в `core.extension`.
- **`page--node--4.html.twig` невалиден как Twig** (незакрытый/битый заголовочный комментарий и `{{ http://… }}` без кавычек) — страница `/go` при рендере получит ошибку шаблона, пока файл не исправят.
- **Несовпадение ссылок редиректа**: view `tags_search` формирует ссылку `/go/{{ field_product_sku }}`, а алиас `/go` ведёт на один узел `node/4` без аргумента SKU; параметризованного обработчика `/go/<sku>` в коде нет.
- **`page.html.twig` — демо-вёрстка Otto**: жёстко прописаны ссылки `index01.html`, `works.html`, `project01.html`, `about.html` и т. п., которые на Drupal-сайте не существуют (404); регионы `header/sidebar/footer` закомментированы; мобильное меню и панели — статичные.
- **`js/custom/main.js`** содержит отладочные `console.log(jQuery/Drupal/drupalSettings)`.
- **Менью/навигация** на шаблоне использует атрибуты `data-sub-nav-target`, ссылки на статические `index*.html`.
- **Тема скопирована из шаблона Otto** — часть ассетов (иконки, слайды, «agency», «photography», «news») к магазину отношения не имеют; `screenshot.png` — дефолтная картинка Bootstrap-темы.
- **`stillmart.settings`** в дампе ссылается на `http://stillmart/...` — старое имя хоста.
- **`system.site.name = "Drupal"`** — название сайта не настроено; email `mailbox@stillmart.com`; GA-аккаунт `UA-88491489-1` (универсальная аналитика снята с поддержки).
- **Язык контента**: товары записаны как `en`, хотя названия — русский машинный перевод; настройка `language.negotiation` (domain `ru`/`en`) нерабочая.
- **Дамп содержит пустые `node__body`** (тела материалов вырезаны/не заполнялись) — страница `/go` и товары не имеют текста, только поля.
- **`drupal/console` в vendor + `console/` конфиг** с путями `/tmp` и `~/.ssh` — заготовка Drupal Console, к реальному окружению не привязана.

### Данные

- Объём дампов в git: `stillmart.sql` (~98 МБ) + `stillmart8.sql` (~61 МБ), плюс `vendor/` и `core/` — репозиторий весит ~38 МБ в сжатом git-паке, но рабочее дерево ~200+ МБ. Для дальнейшей работы дампы стоит вынести в релиз/Git LFS/внешнее хранилище.
- Изображения товаров — внешние ссылки 2016 года на `alicdn.com`; в дампе 4516 товаров, загруженных картинок локально нет.
- Партнёрский редирект (alipromo CPA) — внешняя зависимость, которая, скорее всего, больше не активна.

---

## 🔒 Безопасность

В репозиторий (приватный) попали вещи, которые нельзя оставлять так при любой публикации/передаче:

| Что | Где | Рекомендация |
|-----|-----|--------------|
| Пароль БД `stillmart`/`stillmart` | `sites/default/settings.php`, `deploy/docker-compose.yml` (`root/revived`) | сменить, вынести в env/секреты |
| `hash_salt` | `sites/default/settings.php` (`$settings['hash_salt']`) | сгенерировать новый |
| Хэши паролей пользователей `admin`, `epn`, `epn_ru` | `stillmart.sql`, `stillmart8.sql` | сменить пароли / пересоздать пользователей |
| Email-адреса и uid | дампы | очистить перед публикацией дампа |
| `.idea/` (локальные пути, workspace) | `.idea/workspace.xml` | удалить из git, добавить в `.gitignore` |
| `devel`/`kint` и `restui` включены | `core.extension` в дампе | отключить на любой публичной копии |
| `update_free_access = FALSE` | `settings.php` | оставить `FALSE`, проверить |
| В `console/config.yml` — пример ключей `~/.ssh/id_rsa` | `console/config.yml` | это шаблон, но проверено: реальных ключей нет |

- `trusted_host_patterns` ограничен `stillmart`, `localhost`, `127.0.0.1` — при новом хосте нужно добавить шаблон.
- `deploy/docker-compose.yml` публикует порт только на `127.0.0.1` — не открывайте наружу старый PHP 7.1.

---

## 📚 Документация в репозитории

| Файл | Содержание |
|------|-----------|
| [`docs/REVIVAL-NOTES.md`](docs/REVIVAL-NOTES.md) | Как проект восстановлен из архива (`F:\Backup\Backup.zip`), что поправлено при развёртывании, локальные креды, деплой на `127.0.0.1:8091` |
| [`README.txt`](README.txt) | Стандартный README ядра Drupal 8 (не о проекте) |
| [`Importsql-README.txt`](Importsql-README.txt) | Черновик команд загрузки XML-дампов AliExpress в таблицы `product`, `images`, `ruimages` (MySQL/MAMP) |
| `modules/stillmart/migrate_epn/README.txt` | Унаследованный текст `migrate_example_advanced` (wine-пример), к EPN не относится |
| `themes/stillmart/README.md` | Инструкция по саб-темингу Bootstrap через LESS Starterkit |
| `themes/stillmart/templates/README.md`, `modules/README.txt`, `profiles/README.txt`, `sites/README.txt`, `themes/README.txt` | Стандартные README Drupal |

---

## 📄 Лицензия

- Ядро и тема-база Drupal — **GPL-2.0-or-later** ([`LICENSE.txt`](LICENSE.txt), GitHub определяет `GPL-2.0`).
- HTML-шаблон **Otto** (`otto/`) и тема `stillmart` — производные от коммерческого/ThemeForest-шаблона; перед публичным использованием ознакомьтесь с его лицензией (в репозитории файла лицензии шаблона нет).
- Дампы БД содержат демонстрационный контент 2016 года; названия товаров и изображения — с AliExpress (ссылки на сторонние изображения), права на контент не передаются.

---

<div align="center">
<sub>Восстановлено из архива 14.12.2026 · слепок Drupal 8.2.3 · ветка <code>main</code></sub>
</div>