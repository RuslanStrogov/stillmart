# stillmart — восстановление из архива

**Что это:** сайт «StillMart» — интернет-магазин (Drupal 8).
**Стек:** Drupal 8.2.3 · PHP 7.1 · MySQL/MariaDB (utf8).
**Источник:** архив рабочей машины `F:\Backup\Backup.zip` → `Documents/sites.zip` → `sites/stillmart`.
  (Рабочая папка `Documents/sites/stillmart` в бэкапе была НЕПОЛНОЙ — отсутствовал `vendor/composer/*`;
   полная копия лежала внутри `Documents/sites.zip`.)

## Как поднято
- Код: этот репозиторий (корень = docroot Drupal).
- БД: дамп `stillmart.sql` / `stillmart8.sql` → база `stillmart8`.
- Деплой: `deploy/` (docker-compose + nginx + php7.1 Dockerfile). Локально: `127.0.0.1:8091`.

## Правки при развёртывании (для запуска легаси в 2026)
1. `sites/default/settings.php`:
   - `$databases['default']['default']`: `host` ⇒ `db`, удалён `unix_socket` (путь MAMP).
   - Оставлен только `default` — блок `$databases['upgrade']` удалён: Drupal открывал и его,
     а там был MAMP-сокет → `PDOException [2002]` на bootstrap.
   - `$settings['trusted_host_patterns']` += `localhost`, `127.0.0.1`.
2. Сгенерирован Composer-автолоадер (`composer dump-autoload -o`) — в бэкапе отсутствовал.
3. В `deploy/php/Dockerfile` — apt переключён на archive.debian.org (Debian stretch EOL).

## Учётные данные (локальные, деплой)
- MySQL: root/`revived`; пользователь `stillmart` / `stillmart`, база `stillmart8`.
- Drupal-админ: uid=1 (см. таблицу `users` дампа).
