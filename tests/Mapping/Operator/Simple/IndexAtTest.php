<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Tests\Mapping\Operator\Simple;

use PHPUnit\Framework\Attributes\DataProvider;
use Pimcore\Bundle\DataImporterBundle\Exception\InvalidConfigurationException;
use TorqIT\DataImporterExtensionsBundle\Mapping\Operator\Simple\IndexAt;

class IndexAtTest extends OperatorTestCase
{
    #[DataProvider('lookups')]
    public function testReturnsElementAtIndex(mixed $index, mixed $input, mixed $expected): void
    {
        self::assertSame($expected, $this->operator(IndexAt::class, ['index' => $index])->process($input));
    }

    public static function lookups(): iterable
    {
        yield 'numeric string index' => ['0', ['a', 'b'], 'a'];
        yield 'integer index' => [1, ['a', 'b'], 'b'];
        yield 'string key' => ['sku', ['sku' => 'X1'], 'X1'];
        yield 'index out of range' => ['3', ['a'], null];
        yield 'no index configured' => ['', ['a'], null];
        yield 'input is not an array' => [0, 'a', null];
    }

    #[DataProvider('invalidIndexes')]
    public function testRejectsInvalidIndex(mixed $index): void
    {
        $this->expectException(InvalidConfigurationException::class);

        $this->operator(IndexAt::class, ['index' => $index]);
    }

    public static function invalidIndexes(): iterable
    {
        yield 'negative string' => ['-1'];
        yield 'negative integer' => [-2];
        yield 'float' => [1.5];
        yield 'array' => [[]];
    }
}
