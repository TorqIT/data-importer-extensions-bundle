<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Tests\Helper;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use TorqIT\DataImporterExtensionsBundle\Helper\PathWithSlashBuilder;
use TorqIT\DataImporterExtensionsBundle\Tests\PimcoreEventDispatcherTrait;

class PathWithSlashBuilderTest extends TestCase
{
    use PimcoreEventDispatcherTrait;

    protected function setUp(): void
    {
        $this->bootEventDispatcher();
    }

    #[DataProvider('paths')]
    public function testBuildPath(array $row, string $path, string $expected): void
    {
        self::assertSame($expected, PathWithSlashBuilder::buildPath($row, $path));
    }

    public static function paths(): iterable
    {
        yield 'slash in a value starts a new level' => [['Cars/GMC', 'Sierra'], '/Products/$[0]/$[1]', '/Products/Cars/GMC/Sierra'];
        yield 'nested keys' => [['a' => ['b' => 'X/Y']], '/P/$[a][b]/tail', '/P/X/Y/tail'];
        yield 'relative path stays relative' => [['Sierra'], 'rel/$[0]', 'rel/Sierra'];
        yield 'two placeholders in one segment' => [['x'], '/P/$[0]-$[0]', '/P/x-x'];
        yield 'empty value is dropped' => [['', 'Sierra'], '/Products/$[0]/$[1]', '/Products/Sierra'];
        yield 'missing column is dropped' => [['Sierra'], '/Products/$[0]/$[5]', '/Products/Sierra'];
        yield 'nested key on a scalar is dropped' => [['scalar'], '/Products/$[0][x]', '/Products'];
        yield 'all values empty collapses to root' => [['', ''], '/$[0]/$[1]', '/'];
        yield 'doubled slashes are collapsed' => [['x'], '/P//Q/$[0]', '/P/Q/x'];
    }
}
