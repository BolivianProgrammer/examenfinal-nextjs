#!/usr/bin/env bash
# Prepara una VM de Oracle Cloud (Ubuntu 22.04/24.04) para recibir los despliegues.
# Ejecutar UNA vez en la VM:  bash setup-oci.sh
set -euo pipefail

echo ">> Instalando Docker Engine + plugin docker compose"
sudo apt-get update -y
sudo apt-get install -y ca-certificates curl
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker "$USER"

echo ">> Abriendo puertos 80 (production) y 8080 (staging) en el firewall del SO"
# Las imágenes Ubuntu de OCI traen reglas iptables que bloquean todo menos SSH
# (las reglas deben quedar ANTES del REJECT, si no nunca se aplican)
for port in 80 8080; do
  while sudo iptables -D INPUT -m state --state NEW -p tcp --dport "$port" -j ACCEPT 2>/dev/null; do :; done
  pos=$(sudo iptables -L INPUT --line-numbers -n | awk '$2=="REJECT"{print $1; exit}')
  sudo iptables -I INPUT "${pos:-1}" -m state --state NEW -p tcp --dport "$port" -j ACCEPT
done
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y iptables-persistent
sudo netfilter-persistent save

mkdir -p ~/examenfinal/production ~/examenfinal/staging

echo ">> Listo. Cierra sesión y vuelve a entrar para usar docker sin sudo."
echo ">> Recuerda abrir los puertos 80 y 8080 en la Security List de la VCN (consola OCI)."
