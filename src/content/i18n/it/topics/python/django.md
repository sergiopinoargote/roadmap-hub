---
title: "Django"
summary: 'Django è un framework web completo: modelli di database, URL, template, form, utenti e un pannello di amministrazione, tutto incluso.'
---

## Batterie incluse

Django segue il pattern **MTV**: Model (dati), Template (HTML), View (logica). Definisci un modello e Django crea la tabella, l'admin e le migrazioni.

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
caption: "Una richiesta in Django."
items:
  - label: "URL"
    note: "urls.py sceglie una vista."
    icon: globe
  - label: "Vista"
    note: "Ottiene dati dal modello."
    icon: code
  - label: "Modello"
    note: "Parla con il database."
    icon: database
  - label: "Template"
    note: "Genera l'HTML."
    icon: browser
```

```figure
type: layers
caption: "Cosa ottieni gratis."
items:
  - label: "ORM e migrazioni"
    note: "Tabelle da classi Python."
    icon: database
  - label: "Pannello admin"
    note: "Modifica i dati nel browser."
    icon: user
  - label: "Autenticazione"
    note: "Utenti e permessi."
    icon: lock
  - label: "Sicurezza"
    note: "Protezione da CSRF, XSS e SQL injection."
    icon: gear
```

## Errori comuni

- Mettere logica pesante nei template. Tienila in viste o modelli.
- Dimenticare `makemigrations` e `migrate` dopo aver cambiato un modello.
- `DEBUG = True` e una chiave segreta in produzione.

## Provalo tu stesso

Segui il tutorial ufficiale per creare un piccolo blog, poi aggiungi un modello `Comment` e mostra i commenti nella pagina del post.
