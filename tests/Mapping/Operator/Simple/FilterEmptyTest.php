<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Tests\Mapping\Operator\Simple;

use TorqIT\DataImporterExtensionsBundle\Mapping\Operator\Simple\FilterEmpty;

class FilterEmptyTest extends OperatorTestCase
{
    public function testRemovesNullEmptyStringAndEmptyArrayAndReindexes(): void
    {
        $result = $this->operator(FilterEmpty::class)->process(['a', '', null, [], 'b']);

        self::assertSame(['a', 'b'], $result);
    }

    public function testKeepsZeroAndFalse(): void
    {
        $result = $this->operator(FilterEmpty::class)->process([0, '0', false, '']);

        self::assertSame([0, '0', false], $result);
    }

    public function testReturnsNullForNonArrayInput(): void
    {
        self::assertNull($this->operator(FilterEmpty::class)->process('a'));
    }
}
