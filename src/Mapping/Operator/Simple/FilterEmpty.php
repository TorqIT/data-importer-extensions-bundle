<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Mapping\Operator\Simple;

use Pimcore\Bundle\DataImporterBundle\Mapping\Operator\AbstractOperator;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag(name: 'pimcore.datahub.data_importer.operator', attributes: ['type' => 'filterEmpty'])]
class FilterEmpty extends AbstractOperator
{
    /**
     * @return list<mixed>|null the non-empty values re-indexed, or null when the input is not an array
     */
    public function process($inputData, bool $dryRun = false)
    {
        if (!is_array($inputData)) {
            return null;
        }

        return array_values(array_filter(
            $inputData,
            static fn (mixed $value): bool => $value !== null && $value !== '' && $value !== []
        ));
    }

    public function evaluateReturnType(string $inputType, ?int $index = null): string
    {
        return $inputType;
    }
}
