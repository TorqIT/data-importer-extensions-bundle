<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Resolver\Location;

use Pimcore\Bundle\DataImporterBundle\Exception\InvalidConfigurationException;
use Pimcore\Bundle\DataImporterBundle\Tool\DataObjectLoader;
use Pimcore\Model\DataObject;
use Pimcore\Model\DataObject\AbstractObject;
use Pimcore\Model\Element\ElementInterface;
use Psr\Log\LoggerAwareInterface;
use Psr\Log\LoggerAwareTrait;
use Symfony\Component\Lock\LockFactory;
use TorqIT\DataImporterExtensionsBundle\Helper\PathWithSlashBuilder;
use TorqIT\DataImporterExtensionsBundle\Override\CustomFindParentStrategy;

/**
 * FindParentStrategy with a folder fallback built from row data: when the parent lookup finds
 * nothing, the element goes into a folder such as '/Products/Unassigned/$[Source]', created if
 * needed. The static fallback path applies only when that folder cannot be resolved either.
 */
abstract class AbstractFindParentWithAdvancedFallbackStrategy extends CustomFindParentStrategy implements LoggerAwareInterface
{
    use CreatesParentFolderTrait;
    use LoggerAwareTrait;

    protected string $advancedFallbackParent;

    public function __construct(DataObjectLoader $dataObjectLoader, private LockFactory $lockFactory)
    {
        parent::__construct($dataObjectLoader);
    }

    public function setSettings(array $settings): void
    {
        if (empty($settings['advancedFallbackParent'])) {
            throw new InvalidConfigurationException('Empty advanced fallback parent.');
        }

        $this->advancedFallbackParent = $settings['advancedFallbackParent'];

        parent::setSettings($settings);
    }

    public function updateParent(ElementInterface $element, array $inputData): ElementInterface
    {
        $foundParent = $this->findParent($inputData);

        if ($foundParent) {
            return $this->placeUnderFoundParent($element, $foundParent, $inputData);
        }

        $path = PathWithSlashBuilder::buildPath($inputData, $this->advancedFallbackParent);
        $fallbackParent = $this->loadOrCreateParent($this->lockFactory, $path, $this->logger);

        if (!$fallbackParent && $this->fallbackPath) {
            $fallbackParent = DataObject::getByPath($this->fallbackPath);
        }

        return $fallbackParent ? $this->placeUnderFallbackParent($element, $fallbackParent) : $element;
    }

    protected function placeUnderFoundParent(ElementInterface $element, DataObject $parent, array $inputData): ElementInterface
    {
        return $this->applyParent($element, $parent);
    }

    /**
     * A fallback parent is a holding folder, so "create as variant" cannot apply there and an
     * existing variant becomes a plain object.
     */
    protected function placeUnderFallbackParent(ElementInterface $element, ElementInterface $parent): ElementInterface
    {
        if ($element instanceof AbstractObject && $element->getType() === AbstractObject::OBJECT_TYPE_VARIANT) {
            $element->setType(AbstractObject::OBJECT_TYPE_OBJECT);
        }

        return $element->setParent($parent);
    }
}
