# grav-theme-the-mizen

A responsive Grav theme: top navigation, main content area, optional right-hand sidebar. It has a built-in Image Gallery and a method to keep images changed on the server updated on the page

## Install

Copy this folder to `user/themes/the-mizen`, then set `pages.theme: the-mizen` in
`user/config/system.yaml` (or choose it under Themes in the Admin panel).

## Templates

| Template      | Use                                              |
| ------------- | ------------------------------------------------ |
| `default`     | Standard pages                                   |
| `blog`        | Lists the children of a page                     |
| `gallery`    | A Photo Gallery                               |
| `item`        | A single blog post                               |
| `error`       | 404 page                                         |
| `modular`     | A page built from modules (see below)            |

A blog page needs a collection in its header:

```yaml
content:
    items: '@self.children'
    order:
        by: date
        dir: desc
    limit: 10
    pagination: true
```

## Hiding the page title

Add `show_title: false` to a page header to hide its title heading on the page. The
heading stays in the HTML for screen readers and search engines. The menu label and
the browser tab title are not affected. Use `menu: Label` in the header to change
what the navigation shows.

```yaml
title: Home
show_title: false
```

## Modular pages

Create a page folder containing `modular.md`, then add child folders that start
with an underscore, one per module. Module templates are in `templates/modular/`:
`hero`, `features` and `text`.

```
user/pages/01.home/
    modular.md
    _hero/hero.md
    _features/features.md
    _intro/text.md
```

`modular.md` header:

```yaml
title: Home
content:
    items: '@self.modular'
sidebar: false                # optional
```

`_hero/hero.md` header (button is optional):

```yaml
title: Welcome
button:
    text: Get started
    url: /about
```

`_features/features.md` header:

```yaml
title: What we do
features:
    - title: First
      text: A short description.
    - title: Second
      text: Another short description.
```

`_intro/text.md` can set `show_title: true` to display its title.

The hero title can be hidden with `show_title: false` in `_hero/hero.md`, or in `modular.md` to hide it for the page.

### Sidebar on modular pages

On a modular page the sidebar shows only the content of a `sidebar` module. Nothing
is taken from the theme settings, and no navigation or recent-posts list is added.

```
user/pages/01.home/
    modular.md
    _sidebar/sidebar.md
```

Write the sidebar in the body of `sidebar.md`. Its title is shown as the sidebar
heading; set `show_title: false` in its header to hide it. If the page has no
`sidebar` module (or has `sidebar: false`), no sidebar is shown. Other page
templates keep the sidebar described below.

## Logo and favicon

The logo is `images/logo.png` (shown in the header beside the site title) and the
favicon is `images/favicon.ico`. Replace either file to change them.

## Sidebar

Configure it in `user/config/themes/the-mizen.yaml` or in the Admin panel
(Themes > the-mizen): intro text, recent pages from a route such as `/blog`, and a
page-section list that appears automatically on pages with siblings.

Per page, in the page header:

```yaml
sidebar: false                # hide the sidebar on this page
sidebar_content: |            # extra Markdown shown at the top of the sidebar
    Extra notes for this page.
```

## Navigation

The menu lists every visible top-level page, with a dropdown for visible
children. On screens narrower than 48rem it collapses behind a Menu button.

## Gallery

Put all the images for the gallery in the same folder as the page you are using to display them.
Then in the frontmatter add the Gallery Template and the images with their captions like so:

```yaml
template: gallery
captions:
  image_one.jpg: Add your caption here for image_one.jpg
  another_image.jpg: Add your caption here for another_image.jpg
  and_another.jpg: Add your caption here for and_another.jpg
```
