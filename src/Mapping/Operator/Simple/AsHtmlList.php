<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Mapping\Operator\Simple;

use Pimcore\Bundle\DataImporterBundle\Mapping\Operator\AbstractOperator;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag(name: 'pimcore.datahub.data_importer.operator', attributes: ['type' => 'asHtmlList'])]
class AsHtmlList extends AbstractOperator
{
    private const string DEFAULT_DELIMITER = '|';

    private string $delimiter = self::DEFAULT_DELIMITER;

    public function setSettings(array $settings): void
    {
        $delimiter = (string) ($settings['delimiter'] ?? '');

        $this->delimiter = $delimiter === ''
            ? self::DEFAULT_DELIMITER
            : str_replace(['\n', '\r', '\t'], ["\n", "\r", "\t"], $delimiter);
    }

    /**
     * @return string|null an HTML unordered list, or null when the input has no items
     */
    public function process($inputData, bool $dryRun = false)
    {
        $items = [];
        foreach (is_array($inputData) ? $inputData : [$inputData] as $value) {
            if (!is_scalar($value)) {
                continue;
            }

            foreach (explode($this->delimiter, (string) $value) as $item) {
                $item = trim($item);
                if ($item !== '') {
                    $items[] = $item;
                }
            }
        }

        if ($items === []) {
            return null;
        }

        $listItems = array_map(
            static fn (string $item): string => '<li>' . htmlspecialchars($item, ENT_QUOTES) . '</li>',
            $items
        );

        return '<ul>' . implode('', $listItems) . '</ul>';
    }

    public function evaluateReturnType(string $inputType, ?int $index = null): string
    {
        return 'default';
    }
}
