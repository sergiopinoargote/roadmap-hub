---
title: Accessibility
summary: Build pages that people can use with a keyboard, a screen reader or low vision.
order: 2
---

Accessibility means everyone can use what you build, including people who navigate with a keyboard, use a screen reader, have low vision or are on a bright phone screen outdoors. Most of it comes from using HTML properly.

## Use the right element

A button should be a `<button>`, a link should be an `<a href>`, and a page needs real headings in order. Native elements come with keyboard support and the right meaning for assistive technology.

```html
<!-- Do -->
<button type="button" onclick="save()">Save</button>

<!-- Don't -->
<div class="btn" onclick="save()">Save</div>
```

## Make everything reachable by keyboard

Press Tab through your page. You should reach every control in a logical order and always see where focus is. Never remove the focus outline without replacing it with something equally visible.

## Describe images and inputs

- Give meaningful images an `alt` that says what they show. Use `alt=""` for decoration.
- Connect every input to a `<label>`. A placeholder is not a label, because it disappears while typing.
- Say what went wrong in an error message and how to fix it.

## Check colour and size

Normal text needs a contrast ratio of at least 4.5:1 against its background. Don't use colour as the only signal, so add an icon or text to an error shown in red. Let text resize to 200% without breaking the layout.

## Use ARIA sparingly

ARIA fills gaps that HTML can't. The first rule is to use a native element if one exists. Wrong ARIA is worse than none.

## Test it

Tab through every page, zoom to 200%, and try a screen reader such as VoiceOver or NVDA on your main flow. Run an automated checker like axe, but remember it only finds a fraction of issues.
