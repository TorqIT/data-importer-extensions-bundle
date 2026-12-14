<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Resolver\Location;

use Doctrine\DBAL\Connection;
use Pimcore\Bundle\DataImporterBundle\Tool\DataObjectLoader;
use Pimcore\Cache;
use Pimcore\Model\DataObject;
use Pimcore\Model\DataObject\AbstractObject;
use Pimcore\Model\DataObject\Concrete;
use Pimcore\Model\Element\ElementInterface;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Lock\LockFactory;

/**
 * Find Parent (Advanced Fallback) strategy that can also take the element's position among its
 * siblings from a second, optional data source column. When that column is configured, the row
 * carries a non-negative number and the parent lookup found an object, the element gets that
 * index and the parent is switched to index sorting. A folder is never switched, whether it was
 * found by the lookup or is the fallback.
 */
#[AutoconfigureTag(name: 'pimcore.datahub.data_importer.resolver.location', attributes: ['type' => 'findParentWithAdvancedFallbackAndSortIndex'])]
class FindParentWithAdvancedFallbackAndSortIndexStrategy extends AbstractFindParentWithAdvancedFallbackStrategy
{
    protected mixed $sortIndexDataSourceIndex = null;

    public function __construct(DataObjectLoader $dataObjectLoader, LockFactory $lockFactory, private Connection $db)
    {
        parent::__construct($dataObjectLoader, $lockFactory);
    }

    public function setSettings(array $settings): void
    {
        $sortIndex = $settings['sortIndexDataSourceIndex'] ?? null;
        $this->sortIndexDataSourceIndex = ($sortIndex === 0 || $sortIndex === '0' || !empty($sortIndex)) ? $sortIndex : null;

        parent::setSettings($settings);
    }

    protected function placeUnderFoundParent(ElementInterface $element, DataObject $parent, array $inputData): ElementInterface
    {
        $element = parent::placeUnderFoundParent($element, $parent, $inputData);

        if ($this->sortIndexDataSourceIndex === null || !$parent instanceof Concrete) {
            return $element;
        }

        $sortIndex = $inputData[$this->sortIndexDataSourceIndex] ?? null;
        if (!$element instanceof AbstractObject || !is_numeric($sortIndex) || (int) $sortIndex < 0) {
            return $element;
        }

        $element->setIndex((int) $sortIndex);

        if ($parent->getChildrenSortBy() !== AbstractObject::OBJECT_CHILDREN_SORT_BY_INDEX) {
            $this->switchParentToIndexSort($parent);
        }

        return $element;
    }

    /**
     * Written with SQL rather than a parent save: a save per child would create a parent version
     * for every row. The cached parent is dropped so other processes read the new sort mode, and the
     * in-memory parent is updated so listeners on the child's save see it too. A parent imported in
     * the same run can still save its old sort mode back; the next child row sets it again.
     */
    private function switchParentToIndexSort(AbstractObject $parent): void
    {
        $this->db->executeStatement(
            'UPDATE objects SET childrenSortBy = ?, childrenSortOrder = ? WHERE id = ?',
            [AbstractObject::OBJECT_CHILDREN_SORT_BY_INDEX, AbstractObject::OBJECT_CHILDREN_SORT_ORDER_DEFAULT, $parent->getId()]
        );
        Cache::remove('object_' . $parent->getId());
        $parent->setChildrenSortBy(AbstractObject::OBJECT_CHILDREN_SORT_BY_INDEX);
        $parent->setChildrenSortOrder(AbstractObject::OBJECT_CHILDREN_SORT_ORDER_DEFAULT);
    }
}
