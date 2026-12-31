CREATE TABLE product (
    id BIGINT(30) NOT NULL PRIMARY KEY,
    name text NULL,
    category text NULL,
    price VARCHAR(40) NULL,
    created TIMESTAMP
);

LOAD XML INFILE 'C:/OpenServer/alidump.yml' INTO TABLE product ROWS IDENTIFIED BY '<offer>';

CREATE TABLE images (
    id BIGINT(30) NOT NULL,
    picture text NULL
);

LOAD XML INFILE 'C:/OpenServer/alidump.yml' INTO TABLE images ROWS IDENTIFIED BY '<picture>';
LOAD XML INFILE 'C:/OpenServer/minialidump.yml' INTO TABLE ruimages ROWS IDENTIFIED BY '<picture>';

#export table to file
mysqldump import images > images.sql

#import file to table
mysql -ustillmaart -p import images < images.sql

/Applications/MAMP/Library/bin/mysql -u stillmart -p import images < images.sql

/Applications/MAMP/Library/bin/mysql -ustillmart -p import < images.sql
/Applications/MAMP/Library/bin/mysql -ustillmart -p import < product.sql

/Applications/MAMP/Library/bin/mysql -ustillmart -p import  < ruimages.sql

http://studio.gd/node/5