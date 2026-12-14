<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Mapping\Operator\Simple;

use Pimcore\Bundle\DataImporterBundle\Exception\InvalidConfigurationException;
use Pimcore\Bundle\DataImporterBundle\PimcoreDataImporterBundle;
use Pimcore\Model\DataObject;
use Pimcore\Model\DataObject\ClassDefinition;
use Pimcore\Model\DataObject\Service;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Throwable;
use TorqIT\DataImporterExtensionsBundle\Override\CustomLoadDataObject;

#[AutoconfigureTag(name: 'pimcore.datahub.data_importer.operator', attributes: ['type' => 'loadOrCreateDataObject'])]
class LoadOrCreateDataObject extends CustomLoadDataObject
{
    protected bool $createIfNotFound = false;

    protected bool $publishOnCreate = false;

    protected string $createPath = '/';

    public function setSettings(array $settings): void
    {
        parent::setSettings($settings);
        $this->createIfNotFound = (bool) ($settings['createIfNotFound'] ?? false);
        $this->publishOnCreate = (bool) ($settings['publishOnCreate'] ?? false);
        $this->loadUnpublished = $this->loadUnpublished || $this->createIfNotFound;
        $this->createPath = $settings['createPath'] ?? '/';
    }

    public function process($inputData, bool $dryRun = false)
    {
        if (!$this->createIfNotFound) {
            return parent::process($inputData, $dryRun);
        }

        if (!is_array($inputData)) {
            return $this->loadOrCreate($inputData, $dryRun);
        }

        // Resolve each item on its own so one found value doesn't stop the missing ones being created
        $objects = [];
        foreach ($inputData as $data) {
            $object = $this->loadOrCreate($data, $dryRun);
            if ($object !== null) {
                $objects[] = $object;
            }
        }

        return $objects;
    }

    private function loadOrCreate(mixed $data, bool $dryRun): ?DataObject
    {
        $object = parent::process($data, $dryRun);
        if ($object !== null) {
            return $object;
        }

        if ($dryRun || (empty($data) && $data !== '0')) {
            return null;
        }

        try {
            $created = $this->createDataObject(trim((string) $data));
            $this->applicationLogger->info(
                sprintf('Created new data object with key `%s` at `%s`', $created->getKey(), $created->getRealFullPath()),
                ['component' => PimcoreDataImporterBundle::LOGGER_COMPONENT_PREFIX . $this->configName]
            );

            return $created;
        } catch (Throwable $e) {
            $this->applicationLogger->error(
                sprintf('Failed to create data object from `%s`: %s', $data, $e->getMessage()),
                ['component' => PimcoreDataImporterBundle::LOGGER_COMPONENT_PREFIX . $this->configName]
            );

            return null;
        }
    }

    private function createDataObject(string $keyValue): DataObject\Concrete
    {
        if ($this->loadStrategy !== self::LOAD_STRATEGY_ATTRIBUTE || empty($this->attributeDataObjectClassId)) {
            throw new InvalidConfigurationException(
                'Create if not found requires the "attribute" load strategy with a class selected.'
            );
        }

        $class = ClassDefinition::getById($this->attributeDataObjectClassId);
        if (empty($class)) {
            throw new InvalidConfigurationException(
                sprintf('Class `%s` not found.', $this->attributeDataObjectClassId)
            );
        }

        $safeKey = Service::getValidKey($keyValue, 'object');
        $className = '\\Pimcore\\Model\\DataObject\\' . ucfirst($class->getName());
        $parentFolder = Service::createFolderByPath($this->createPath);

        $fullPath = rtrim($this->createPath, '/') . '/' . $safeKey;
        $existing = DataObject::getByPath($fullPath);
        if ($existing instanceof DataObject\Concrete) {
            return $existing;
        }

        $object = new $className();
        $object->setParent($parentFolder);
        $object->setKey($safeKey);
        $object->setPublished($this->publishOnCreate);

        if ($this->attributeName) {
            $setter = 'set' . ucfirst($this->attributeName);
            if (method_exists($object, $setter)) {
                if ($this->attributeLanguage) {
                    $object->$setter($keyValue, $this->attributeLanguage);
                } else {
                    $object->$setter($keyValue);
                }
            }
        }

        $object->save();

        return $object;
    }
}
