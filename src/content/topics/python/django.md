---
title: 'Django'
summary: 'Django is a full web framework: database models, URLs, templates, forms, users and an admin panel, all included.'
resources:
  - type: docs
    title: 'Django documentation'
    url: https://docs.djangoproject.com/
  - type: docs
    title: 'Python Packaging User Guide'
    url: https://packaging.python.org/
---

## Batteries included

Django follows the **MTV** pattern: Model (data), Template (HTML), View (logic). You define a model, and Django makes the table, the admin and the migrations.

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
caption: "A request in Django."
items:
  - label: "URL"
    note: "urls.py picks a view."
    icon: globe
  - label: "View"
    note: "Gets data from the model."
    icon: code
  - label: "Model"
    note: "Talks to the database."
    icon: database
  - label: "Template"
    note: "Renders HTML."
    icon: browser
```

```figure
type: layers
caption: "What you get for free."
items:
  - label: "ORM and migrations"
    note: "Tables from Python classes."
    icon: database
  - label: "Admin panel"
    note: "Edit data in the browser."
    icon: user
  - label: "Authentication"
    note: "Users and permissions."
    icon: lock
  - label: "Security"
    note: "CSRF, XSS and SQL injection protection."
    icon: gear
```

## Common mistakes

- Putting heavy logic in templates. Keep it in views or models.
- Forgetting `makemigrations` and `migrate` after changing a model.
- `DEBUG = True` and a secret key in production.

## Try it yourself

Follow the official tutorial to build a small blog, then add a `Comment` model and show comments on the post page.
