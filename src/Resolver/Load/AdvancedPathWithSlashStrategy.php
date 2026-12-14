<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Resolver\Load;

use Pimcore\Bundle\DataImporterBundle\Exception\InvalidConfigurationException;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use TorqIT\DataImporterExtensionsBundle\Helper\PathWithSlashBuilder;

#[AutoconfigureTag(name: 'pimcore.datahub.data_importer.resolver.load', attributes: ['type' => 'advancedPathWithSlash'])]
class AdvancedPathWithSlashStrategy extends AbstractAdvancedPathStrategy
{
    public function setSettings(array $settings): void
    {
        if (!isset($settings['advancedPathWithSlash'])) {
            throw new InvalidConfigurationException('Empty advanced path.');
        }

        $this->advancedPath = $settings['advancedPathWithSlash'];
    }

    protected function buildPath(array $inputData): string
    {
        return PathWithSlashBuilder::buildPath($inputData, $this->advancedPath);
    }
}
