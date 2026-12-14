<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Tests\Helper;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use TorqIT\DataImporterExtensionsBundle\Helper\AdvancedPathBuilder;

class AdvancedPathBuilderTest extends TestCase
{
    #[DataProvider('rows')]
    public function testHasValuesForPlaceholders(array $row, string $path, bool $expected): void
    {
        self::assertSame($expected, AdvancedPathBuilder::hasValuesForPlaceholders($row, $path));
    }

    public static function rows(): iterable
    {
        yield 'all columns present' => [['Cars', 'GMC'], '/Products/$[0]/$[1]', true];
        yield 'named and nested keys' => [['a' => ['b' => 'x']], '/P/$[a][b]', true];
        yield 'zero is a value' => [[0, '0'], '/P/$[0]/$[1]', true];
        yield 'no placeholders' => [[], '/Products/Static', true];
        yield 'placeholder with regex operation' => [['Cars'], '/P/$[0]{/^C/}', true];
        yield 'empty string value' => [['', 'Sierra'], '/P/$[0]/$[1]', false];
        yield 'null value' => [['Cars', null], '/P/$[0]/$[1]', false];
        yield 'missing column' => [['Cars'], '/Products/$[0]/$[1]', false];
        yield 'missing named column' => [['a' => 'x'], '/P/$[b]', false];
        yield 'nested key on a scalar' => [['scalar'], '/P/$[0][x]', false];
        yield 'missing nested key' => [['a' => ['b' => 'x']], '/P/$[a][c]', false];
    }
}
