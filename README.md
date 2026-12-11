# grav-theme-the-mizen

A responsive Grav theme with a built-in Image Gallery and a method to keep images changed on the
server updated on the page

## Install

Copy this folder to `user/themes/the-mizen`, then set `pages.theme: the-mizen` in
`user/config/system.yaml` (or choose it under Themes in the Admin panel).
However it is better to create an inherited theme and use that for your site.

## Templates

| Template  | Use                                   |
|-----------|---------------------------------------|
| `default` | Standard pages                        |
| `blog`    | Lists the children of a page          |
| `gallery` | A Photo Gallery                       |
| `item`    | A single blog post                    |
| `error`   | 404 page                              |
| `modular` | A page built from modules (see below) |

## Sidebar

Configure it in `user/config/themes/the-mizen.yaml` or in the Admin panel (Themes > the-mizen):
intro text, recent pages from a route such as `/blog`, and a
page-section list that appears automatically on pages with siblings.

Per page, in the page header:

```yaml
sidebar: false                # hide the sidebar on this page
sidebar_content: |            # extra Markdown shown at the top of the sidebar
  Extra notes for this page.
```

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

## css
You can customize the theme's CSS by editing the `user/themes/the-mizen/css/custom.css` file.
Better still add a css/custom.css file to your site's inherited theme and add your customizations there.
The colours are from a 4 colour palate with two colours lightened

## Creating an Inherited Theme
If you require the functionality of the **Parent Theme** in your **Inherited theme** you will need to create the function `getSubscribedEvents()` in the inherited theme .php file and add this line `return array_merge(parent::getSubscribedEvents(),` to the function.
Here is an example of one of my inherited themes which has other actions going on :
```php
public static function getSubscribedEvents(): array
  {
    return array_merge(parent::getSubscribedEvents(), [
      'onThemeInitialized' => ['onThemeInitialized', 0],
      'onTwigSiteVariables' => ['onTwigSiteVariables', 0],
      'onTwigExtensions' => ['onTwigExtensions', 0],
    ]);
  }
```

