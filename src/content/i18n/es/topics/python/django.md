---
title: "Django"
summary: 'Django es un framework web completo: modelos de base de datos, URL, plantillas, formularios, usuarios y un panel de administración, todo incluido.'
---

## Baterías incluidas

Django sigue el patrón **MTV**: Model (datos), Template (HTML), View (lógica). Defines un modelo y Django crea la tabla, el admin y las migraciones.

```python
# models.py
from django.db import models

class Post(models.Model):
    title = models.CharField(max_length=120)
    body = models.TextField()
    published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

# views.py
from django.shortcuts import render, get_object_or_404

def post_list(request):
    posts = Post.objects.filter(published=True).order_by('-created_at')
    return render(request, 'blog/list.html', {'posts': posts})

def post_detail(request, pk):
    post = get_object_or_404(Post, pk=pk, published=True)
    return render(request, 'blog/detail.html', {'post': post})

# urls.py
from django.urls import path
urlpatterns = [
    path('', post_list),
    path('<int:pk>/', post_detail),
]

# Shell commands
# python manage.py makemigrations && python manage.py migrate
# python manage.py createsuperuser && python manage.py runserver
```

```figure
type: flow
caption: "Una petición en Django."
items:
  - label: "URL"
    note: "urls.py elige una vista."
    icon: globe
  - label: "Vista"
    note: "Obtiene datos del modelo."
    icon: code
  - label: "Modelo"
    note: "Habla con la base de datos."
    icon: database
  - label: "Plantilla"
    note: "Genera el HTML."
    icon: browser
```

```figure
type: layers
caption: "Lo que obtienes gratis."
items:
  - label: "ORM y migraciones"
    note: "Tablas a partir de clases de Python."
    icon: database
  - label: "Panel de administración"
    note: "Edita datos en el navegador."
    icon: user
  - label: "Autenticación"
    note: "Usuarios y permisos."
    icon: lock
  - label: "Seguridad"
    note: "Protección contra CSRF, XSS e inyección SQL."
    icon: gear
```

## Errores comunes

- Poner lógica pesada en las plantillas. Mantenla en vistas o modelos.
- Olvidar `makemigrations` y `migrate` tras cambiar un modelo.
- `DEBUG = True` y una clave secreta en producción.

## Pruébalo tú mismo

Sigue el tutorial oficial para crear un blog pequeño, luego añade un modelo `Comment` y muestra los comentarios en la página del post.
