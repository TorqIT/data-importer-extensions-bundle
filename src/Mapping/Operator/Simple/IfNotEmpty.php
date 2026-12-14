<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Mapping\Operator\Simple;

use Pimcore\Bundle\DataImporterBundle\Exception\InvalidConfigurationException;
use Pimcore\Bundle\DataImporterBundle\Mapping\Operator\AbstractOperator;
use Pimcore\Bundle\DataImporterBundle\Mapping\Type\TransformationDataTypeService;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag(name: 'pimcore.datahub.data_importer.operator', attributes: ['type' => 'ifNotEmpty'])]
class IfNotEmpty extends AbstractOperator
{
    private string $convertedValue = '';

    public function setSettings(array $settings): void
    {
        $this->convertedValue = (string) ($settings['convertedValue'] ?? '');
    }

    public function process($inputData, bool $dryRun = false)
    {
        if (!is_array($inputData)) {
            return $this->convert($inputData);
        }

        return array_map($this->convert(...), $inputData);
    }

    public function evaluateReturnType(string $inputType, ?int $index = null): string
    {
        if (!in_array($inputType, [TransformationDataTypeService::DEFAULT_TYPE, TransformationDataTypeService::DEFAULT_ARRAY], true)) {
            throw new InvalidConfigurationException(sprintf(
                "Unsupported input type '%s' for if not empty operator at transformation position %s",
                $inputType,
                $index
            ));
        }

        return $inputType;
    }

    private function convert(mixed $value): mixed
    {
        return $value === null || $value === '' || $value === [] ? $value : $this->convertedValue;
    }
}
