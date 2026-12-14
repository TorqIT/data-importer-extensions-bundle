<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Tests\Mapping\Operator\Simple;

use PHPUnit\Framework\Attributes\DataProvider;
use TorqIT\DataImporterExtensionsBundle\Mapping\Operator\Simple\IfNotEmpty;

class IfNotEmptyTest extends OperatorTestCase
{
    #[DataProvider('values')]
    public function testConvertsOnlyNonEmptyValues(mixed $input, mixed $expected): void
    {
        self::assertSame($expected, $this->operator(IfNotEmpty::class, ['convertedValue' => 'Y'])->process($input));
    }

    public static function values(): iterable
    {
        yield 'value' => ['x', 'Y'];
        yield 'zero is a value' => [0, 'Y'];
        yield 'null stays null' => [null, null];
        yield 'empty string stays empty' => ['', ''];
        yield 'empty array stays empty' => [[], []];
        yield 'array is converted per element' => [['a', '', null, []], ['Y', '', null, []]];
    }
}
