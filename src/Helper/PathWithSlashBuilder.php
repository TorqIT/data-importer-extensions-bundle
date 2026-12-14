<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Helper;

use Pimcore\Model\Element\Service as ElementService;

/**
 * Builds a path from `$[index]` placeholders like AdvancedPathBuilder, but keeps slashes inside
 * a substituted value as folder separators, so one column can supply several path levels.
 * A missing column or an empty segment is dropped instead of failing.
 */
class PathWithSlashBuilder
{
    public static function buildPath(array $inputData, string $path, string $type = 'object'): string
    {
        $segments = [];

        foreach (explode('/', $path) as $part) {
            $resolved = self::replacePlaceholders($part, $inputData);

            foreach (explode('/', $resolved) as $segment) {
                if ($segment !== '') {
                    $segments[] = ElementService::getValidKey($segment, $type);
                }
            }
        }

        $built = implode('/', $segments);

        return str_starts_with($path, '/') ? '/' . $built : $built;
    }

    private static function replacePlaceholders(string $part, array $inputData): string
    {
        if (!preg_match_all('/\$((\[[0-9A-Za-z_\-\ ]+\])+)/', $part, $matches)) {
            return $part;
        }

        foreach ($matches[0] as $index => $placeholder) {
            $keys = explode(',', str_replace(['][', '[', ']'], [',', '', ''], $matches[1][$index]));
            $value = $inputData;
            foreach ($keys as $key) {
                $value = is_array($value) ? ($value[$key] ?? '') : '';
            }

            $part = str_replace($placeholder, is_scalar($value) ? (string) $value : '', $part);
        }

        return $part;
    }
}
