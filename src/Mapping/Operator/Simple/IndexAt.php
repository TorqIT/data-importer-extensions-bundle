<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Mapping\Operator\Simple;

use Pimcore\Bundle\DataImporterBundle\Exception\InvalidConfigurationException;
use Pimcore\Bundle\DataImporterBundle\Mapping\Operator\AbstractOperator;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag(name: 'pimcore.datahub.data_importer.operator', attributes: ['type' => 'indexAt'])]
class IndexAt extends AbstractOperator
{
    private int|string|null $index = null;

    public function setSettings(array $settings): void
    {
        $index = $settings['index'] ?? null;

        if ($index === null || $index === '') {
            $this->index = null;

            return;
        }

        if (!is_int($index) && !is_string($index)) {
            throw new InvalidConfigurationException("Index must be a non-negative integer or a string key.");
        }

        if (is_string($index) && (string) (int) $index !== $index) {
            $this->index = $index;

            return;
        }

        if ((int) $index < 0) {
            throw new InvalidConfigurationException("Index must be a non-negative integer or a string key.");
        }

        $this->index = (int) $index;
    }

    public function process($inputData, bool $dryRun = false)
    {
        if (!is_array($inputData) || $this->index === null) {
            return null;
        }

        return $inputData[$this->index] ?? null;
    }

    public function evaluateReturnType(string $inputType, ?int $index = null): string
    {
        return 'default';
    }
}
