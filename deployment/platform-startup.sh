#!/bin/bash
set -euo pipefail

sudo apt-get update
sudo apt-get install -y openjdk-25-jdk nodejs npm maven
sudo npm install -g pm2

cd /opt/eca/backend-platform
mvn -q -f config-server/pom.xml clean package -DskipTests
mvn -q -f service-registry/pom.xml clean package -DskipTests
mvn -q -f api-gateway/pom.xml clean package -DskipTests

mkdir -p logs
pm2 start ecosystem.config.js
pm2 save
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u $USER --hp $HOME
