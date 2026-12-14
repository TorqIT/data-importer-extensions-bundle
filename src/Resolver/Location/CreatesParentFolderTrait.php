<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Resolver\Location;

use Exception;
use Pimcore\Model\DataObject;
use Pimcore\Model\DataObject\Service;
use Pimcore\Model\Element\ElementInterface;
use Symfony\Component\Lock\LockFactory;

/**
 * Requires a `$dataObjectLoader` (DataObjectLoader) property on the using class.
 */
trait CreatesParentFolderTrait
{
    /**
     * Loads the object at $path, creating it as a folder when it does not exist. The lock keeps
     * parallel import workers from creating the same folder twice.
     */
    private function loadOrCreateParent(LockFactory $lockFactory, string $lockPrefix, string $path): ?ElementInterface
    {
        if ($path === '') {
            return null;
        }

        $parent = $this->dataObjectLoader->loadByPath($path);
        if ($parent instanceof DataObject) {
            return $parent;
        }

        $lock = $lockFactory->createLock($lockPrefix . $path);
        if ($lock->acquire(true)) {
            try {
                Service::createFolderByPath($path);
            } catch (Exception) {
            } finally {
                $lock->release();
            }
        }

        $parent = $this->dataObjectLoader->loadByPath($path);

        return $parent instanceof DataObject ? $parent : null;
    }
}
