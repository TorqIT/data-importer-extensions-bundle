<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Tests\DataSource\DataLoader\Xlsx;

use OpenSpout\Common\Entity\Row;
use OpenSpout\Writer\XLSX\Writer;
use PHPUnit\Framework\TestCase;
use TorqIT\DataImporterExtensionsBundle\DataSource\DataLoader\Xlsx\SpoutXlsxDataLoader;

final class SpoutXlsxDataLoaderTest extends TestCase
{
    private string $file;

    protected function setUp(): void
    {
        $this->file = tempnam(sys_get_temp_dir(), 'spout_loader_test') . '.xlsx';

        $writer = new Writer();
        $writer->openToFile($this->file);
        $writer->getCurrentSheet()->setName('Products');
        $writer->addRow(Row::fromValues(['sku', 'name', 'qty', 'price', 'active']));
        $writer->addRow(Row::fromValues(['A-001', "O'Brien", 5, 19.99, true]));
        $writer->addRow(Row::fromValues(['000123', '', 0, 0.5, false]));
        $writer->addNewSheetAndMakeItCurrent()->setName('Other');
        $writer->addRow(Row::fromValues(['x']));
        $writer->close();
    }

    protected function tearDown(): void
    {
        @unlink($this->file);
    }

    public function testGetRowsReturnsTheCellValuesOfTheNamedSheet(): void
    {
        // Act
        $rows = (new SpoutXlsxDataLoader())->getRows($this->file, 'Products');

        // Assert
        self::assertSame(
            [
                ['sku', 'name', 'qty', 'price', 'active'],
                ['A-001', "O'Brien", 5, 19.99, true],
                ['000123', '', 0, 0.5, false],
            ],
            $rows
        );
    }

    public function testIterateRowsYieldsTheSameRowsAsGetRows(): void
    {
        // Arrange
        $loader = new SpoutXlsxDataLoader();

        // Act
        $iterated = iterator_to_array($loader->iterateRows($this->file, 'Products'), false);

        // Assert
        self::assertSame($loader->getRows($this->file, 'Products'), $iterated);
    }

    public function testASheetThatDoesNotExistYieldsNoRows(): void
    {
        self::assertSame([], (new SpoutXlsxDataLoader())->getRows($this->file, 'Missing'));
    }
}
