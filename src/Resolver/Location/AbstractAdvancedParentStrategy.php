<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Resolver\Location;

use Pimcore\Bundle\DataImporterBundle\Exception\InvalidConfigurationException;
use Pimcore\Bundle\DataImporterBundle\Resolver\Location\LocationStrategyInterface;
use Pimcore\Bundle\DataImporterBundle\Tool\DataObjectLoader;
use Pimcore\Model\DataObject;
use Pimcore\Model\Element\ElementInterface;
use Psr\Log\LoggerAwareInterface;
use Psr\Log\LoggerAwareTrait;
use Symfony\Component\Lock\LockFactory;
use TorqIT\DataImporterExtensionsBundle\Helper\AdvancedPathBuilder;

abstract class AbstractAdvancedParentStrategy implements LocationStrategyInterface, LoggerAwareInterface
{
    use CreatesParentFolderTrait;
    use LoggerAwareTrait;

    private const string LOCK_PREFIX = 'data-importer-extensions-advanced-parent-';

    protected string $advancedParent;
    protected ?string $fallbackPath = null;

    public function __construct(
        protected DataObjectLoader $dataObjectLoader,
        private LockFactory $lockFactory
    )
    {
    }

    public function setSettings(array $settings): void
    {
        if (empty($settings['advancedParent'])) {
            throw new InvalidConfigurationException('No advanced parent');
        }

        $this->advancedParent = $settings['advancedParent'];
        $this->fallbackPath = $settings['fallbackPath'] ?? null;
    }

    public function updateParent(ElementInterface $element, array $inputData): ElementInterface
    {
        $path = $this->buildParentPath($inputData);
        $newParent = $this->loadOrCreateFolder($path);

        if (!$newParent && $this->fallbackPath) {
            $newParent = DataObject::getByPath($this->fallbackPath);
        }

        if ($newParent) {
            return $element->setParent($newParent);
        }

        return $element;
    }

    protected function loadOrCreateFolder(string $path): ?ElementInterface
    {
        return $this->loadOrCreateParent($this->lockFactory, self::LOCK_PREFIX, $path, $this->logger);
    }

    protected function buildParentPath(array $inputData): string
    {
        return AdvancedPathBuilder::buildPath($inputData, $this->advancedParent);
    }
}
