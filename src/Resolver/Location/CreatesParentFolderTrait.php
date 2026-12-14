<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Resolver\Location;

use Exception;
use Pimcore\Model\DataObject;
use Pimcore\Model\DataObject\Service;
use Pimcore\Model\Element\ElementInterface;
use Psr\Log\LoggerInterface;
use Symfony\Component\Lock\LockFactory;

/**
 * Requires a `$dataObjectLoader` (DataObjectLoader) property on the using class.
 */
trait CreatesParentFolderTrait
{
    private const string PARENT_FOLDER_LOCK_PREFIX = 'data-importer-extensions-parent-folder-';

    /**
     * Loads the object at $path, creating it as a folder when it does not exist. The lock keeps
     * parallel import workers from creating the same folder twice, whichever strategy they run.
     */
    private function loadOrCreateParent(
        LockFactory $lockFactory,
        string $path,
        ?LoggerInterface $logger = null
    ): ?ElementInterface {
        if ($path === '') {
            return null;
        }

        $parent = $this->dataObjectLoader->loadByPath($path);
        if ($parent instanceof DataObject) {
            return $parent;
        }

        $lock = $lockFactory->createLock(self::PARENT_FOLDER_LOCK_PREFIX . $path);
        if ($lock->acquire(true)) {
            try {
                Service::createFolderByPath($path);
            } catch (Exception $e) {
                $logger?->error(
                    sprintf("Could not create parent folder '%s': %s", $path, $e->getMessage()),
                    ['exception' => $e]
                );
            } finally {
                $lock->release();
            }
        }

        $parent = $this->dataObjectLoader->loadByPath($path);

        return $parent instanceof DataObject ? $parent : null;
    }
}
