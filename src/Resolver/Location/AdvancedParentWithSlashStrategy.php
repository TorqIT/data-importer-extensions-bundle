<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Resolver\Location;

use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use TorqIT\DataImporterExtensionsBundle\Helper\PathWithSlashBuilder;

#[AutoconfigureTag(name: 'pimcore.datahub.data_importer.resolver.location', attributes: ['type' => 'advancedParentWithSlash'])]
class AdvancedParentWithSlashStrategy extends AbstractAdvancedParentStrategy
{
    protected function buildParentPath(array $inputData): string
    {
        return PathWithSlashBuilder::buildPath($inputData, $this->advancedParent);
    }
}
