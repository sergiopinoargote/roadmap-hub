---
title: "Conceptos de la nube"
summary: 'La computación en la nube es alquilar servidores, almacenamiento y servicios por internet y pagar solo lo que usas, en vez de comprar y operar tu propio hardware.'
---

## Alquila, no compres

```text
Cloud computing: rent computing power over the internet, pay for what you use

Five traits (NIST)
1. On-demand self-service   click or API call, no purchase order
2. Broad network access     reachable from anywhere
3. Resource pooling         many customers share big data centers
4. Rapid elasticity         add or remove capacity in minutes
5. Measured service         billed per second, GB or request

Main providers: AWS, Microsoft Azure, Google Cloud (plus DigitalOcean, Cloudflare, ...)

Own servers (on-premises)           Cloud
Buy hardware up front (CapEx)       Pay as you go (OpEx)
Weeks to add capacity               Minutes
You run the data center             Provider runs it
Sized for the peak, idle most days  Scales with real demand

# Launch a server with one command (AWS CLI)
aws ec2 run-instances --image-id ami-0abc1234 --instance-type t3.micro --count 1

Deployment models: public cloud, private cloud, hybrid (both), multi-cloud (several providers).
```

```figure
type: compare
caption: "¿Propio o alquilado?"
columns:
  - title: "Centro de datos propio"
    items:
      - "Gran gasto inicial"
      - "Semanas para añadir capacidad"
      - "Tú mantienes todo"
  - title: "Nube"
    items:
      - "Pago por uso"
      - "Capacidad en minutos"
      - "El proveedor mantiene el hardware"
```

```figure
type: layers
caption: "Rasgos clave."
items:
  - label: "Bajo demanda"
    note: "Autoservicio."
    icon: user
  - label: "Elástica"
    note: "Crece y se reduce."
    icon: cloud
  - label: "Compartida"
    note: "Centros de datos compartidos."
    icon: server
  - label: "Medida"
    note: "Se factura por uso."
    icon: database
```

## Errores comunes

- Dejar recursos encendidos y pagar servidores inactivos.
- Suponer que la nube es segura y fiable por sí sola.
- Copiar un diseño antiguo on-premises sin cambios.

## Pruébalo tú mismo

Abre una cuenta de capa gratuita, inicia un servidor pequeño, luego elimínalo y comprueba que deja de facturar.
