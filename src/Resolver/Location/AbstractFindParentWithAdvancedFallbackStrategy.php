<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Resolver\Location;

use Pimcore\Bundle\DataImporterBundle\Exception\InvalidConfigurationException;
use Pimcore\Bundle\DataImporterBundle\Tool\DataObjectLoader;
use Pimcore\Model\DataObject;
use Pimcore\Model\DataObject\Concrete;
use Pimcore\Model\Element\ElementInterface;
use Psr\Log\LoggerAwareInterface;
use Psr\Log\LoggerAwareTrait;
use Symfony\Component\Lock\LockFactory;
use TorqIT\DataImporterExtensionsBundle\Helper\PathWithSlashBuilder;
use TorqIT\DataImporterExtensionsBundle\Override\CustomFindParentStrategy;

/**
 * FindParentStrategy with a folder fallback built from row data: when the parent object is not
 * found, the element goes into a folder such as '/Products/Unassigned/$[Source]', created if
 * needed. The static fallback path applies only when that folder cannot be resolved either.
 */
abstract class AbstractFindParentWithAdvancedFallbackStrategy extends CustomFindParentStrategy implements LoggerAwareInterface
{
    use CreatesParentFolderTrait;
    use LoggerAwareTrait;

    private const string LOCK_PREFIX = 'data-importer-extensions-find-parent-advanced-fallback-';

    protected string $advancedFallbackParent;

    protected ?string $staticFallbackPath = null;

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
        $this->staticFallbackPath = $settings['fallbackPath'] ?? null;

        // The parent's own static fallback would win over the advanced fallback, so it is applied here instead.
        $settings['fallbackPath'] = null;
        parent::setSettings($settings);
    }

    public function updateParent(ElementInterface $element, array $inputData): ElementInterface
    {
        $element = parent::updateParent($element, $inputData);

        if ($element->getParent() instanceof Concrete) {
            return $element;
        }

        $path = PathWithSlashBuilder::buildPath($inputData, $this->advancedFallbackParent);
        $newParent = $this->loadOrCreateParent($this->lockFactory, self::LOCK_PREFIX, $path, $this->logger);

        if (!$newParent && $this->staticFallbackPath) {
            $newParent = DataObject::getByPath($this->staticFallbackPath);
        }

        if ($newParent) {
            return $element->setParent($newParent);
        }

        return $element;
    }
}
