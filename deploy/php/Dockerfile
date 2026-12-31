FROM php:7.1-fpm

# Debian stretch (9) is EOL -> switch apt to archive.debian.org
RUN set -eux; \
    sed -i 's|deb.debian.org|archive.debian.org|g; s|security.debian.org|archive.debian.org|g' /etc/apt/sources.list; \
    sed -i '/stretch-updates/d; /stretch\/updates/d' /etc/apt/sources.list; \
    echo 'Acquire::Check-Valid-Until "false";' > /etc/apt/apt.conf.d/99no-check-valid; \
    apt-get update; \
    apt-get install -y --no-install-recommends \
      libpng-dev libjpeg62-turbo-dev libfreetype6-dev \
      libzip-dev zlib1g-dev libxml2-dev libcurl4-openssl-dev; \
    docker-php-ext-configure gd --with-freetype-dir=/usr/include/ --with-jpeg-dir=/usr/include/; \
    docker-php-ext-install -j4 gd pdo_mysql mysqli mbstring zip xml dom simplexml tokenizer curl opcache; \
    rm -rf /var/lib/apt/lists/*

RUN printf "memory_limit=256M\nupload_max_filesize=64M\npost_max_size=64M\nmax_execution_time=120\n" \
      > /usr/local/etc/php/conf.d/zz-revived.ini

WORKDIR /var/www
