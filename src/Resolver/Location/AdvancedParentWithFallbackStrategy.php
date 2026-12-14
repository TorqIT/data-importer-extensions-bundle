<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Resolver\Location;

use Pimcore\Model\DataObject;
use Pimcore\Model\DataObject\Service;
use Pimcore\Model\Element\ElementInterface;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Throwable;

/**
 * AdvancedParentStrategy that also falls back when the path cannot be built from the row, for
 * example when a placeholder's column is missing. The fallback folder is created if needed.
 */
#[AutoconfigureTag(name: 'pimcore.datahub.data_importer.resolver.location', attributes: ['type' => 'advancedParentWithFallback'])]
class AdvancedParentWithFallbackStrategy extends AbstractAdvancedParentStrategy
{
    public function updateParent(ElementInterface $element, array $inputData): ElementInterface
    {
        try {
            $this->buildParentPath($inputData);
        } catch (Throwable) {
            if (!$this->fallbackPath) {
                return $element;
            }

            return $element->setParent(
                DataObject::getByPath($this->fallbackPath) ?? Service::createFolderByPath($this->fallbackPath)
            );
        }

        return parent::updateParent($element, $inputData);
    }
}
