FROM httpd:2.4

LABEL maintainer="matt404 <mwilson@mswis.com>"

COPY cicd/config/my-httpd.conf /usr/local/apache2/conf/httpd.conf

# copy application build files
COPY ./dist/ /usr/local/apache2/htdocs/