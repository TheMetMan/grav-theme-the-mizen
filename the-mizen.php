<?php
namespace Grav\Theme;

use Grav\Common\Grav;
use Grav\Common\Data\Blueprint;
use Grav\Common\Theme;

class TheMizen extends Theme
{
  public static function getSubscribedEvents(): array
  {
    return [
      'onOutputGenerated' => ['onOutputGenerated', 0],
    ];
  }

  /** Adds ?v=<file modified time> to local image addresses so browsers reload changed images. */
  public function onOutputGenerated(): void
  {
    $base = rtrim($this->grav['base_url_relative'], '/');
    $root = rtrim(GRAV_ROOT, '/');

    $this->grav->output = preg_replace_callback(
      '/\b(src|href)=(["\'])([^"\'?#]+\.(?:png|jpe?g|gif|webp|svg))\2/i',
      function (array $m) use ($base, $root) {
        $url = $m[3];

        // Local addresses only: skip http(s):, //host and data: URLs.
        if (!str_starts_with($url, '/') || str_starts_with($url, '//')) {
          return $m[0];
        }
        if ($base !== '' && !str_starts_with($url, $base . '/')) {
          return $m[0];
        }

        $file = $root . rawurldecode(substr($url, strlen($base)));
        $time = is_file($file) ? filemtime($file) : false;

        return $time ? $m[1] . '=' . $m[2] . $url . '?v=' . $time . $m[2] : $m[0];
      },
      $this->grav->output
    ) ?? $this->grav->output;
  }

} /* End of TheMizen class */
