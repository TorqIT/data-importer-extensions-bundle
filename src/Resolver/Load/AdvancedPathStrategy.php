<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Resolver\Load;

use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag(name: 'pimcore.datahub.data_importer.resolver.load', attributes: ['type' => 'advancedPath'])]
class AdvancedPathStrategy extends AbstractAdvancedPathStrategy
{
}
