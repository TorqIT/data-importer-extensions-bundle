<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Tests\Mapping\Operator\Simple;

use PHPUnit\Framework\Attributes\DataProvider;
use TorqIT\DataImporterExtensionsBundle\Mapping\Operator\Simple\AsHtmlList;

class AsHtmlListTest extends OperatorTestCase
{
    #[DataProvider('inputs')]
    public function testBuildsList(string $delimiter, mixed $input, ?string $expected): void
    {
        self::assertSame($expected, $this->operator(AsHtmlList::class, ['delimiter' => $delimiter])->process($input));
    }

    public static function inputs(): iterable
    {
        yield 'trims, escapes and drops empty items' => ['|', 'a| b ||<c>', '<ul><li>a</li><li>b</li><li>&lt;c&gt;</li></ul>'];
        yield 'default delimiter' => ['', 'a|b', '<ul><li>a</li><li>b</li></ul>'];
        yield 'escaped newline delimiter' => ['\n', "a\nb", '<ul><li>a</li><li>b</li></ul>'];
        yield 'array input uses every element' => ['|', ['x|y', 'z', null, ['nested']], '<ul><li>x</li><li>y</li><li>z</li></ul>'];
        yield 'array without items' => ['|', ['', null], null];
        yield 'empty string' => ['|', '', null];
        yield 'null' => ['|', null, null];
    }
}
