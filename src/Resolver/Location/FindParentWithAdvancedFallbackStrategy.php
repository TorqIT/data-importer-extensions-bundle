<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Resolver\Location;

use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag(name: 'pimcore.datahub.data_importer.resolver.location', attributes: ['type' => 'findParentWithAdvancedFallback'])]
class FindParentWithAdvancedFallbackStrategy extends AbstractFindParentWithAdvancedFallbackStrategy
{
}
