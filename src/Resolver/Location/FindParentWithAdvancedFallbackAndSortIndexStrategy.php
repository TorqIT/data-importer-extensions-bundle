<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Resolver\Location;

use Doctrine\DBAL\Connection;
use Pimcore\Bundle\DataImporterBundle\Tool\DataObjectLoader;
use Pimcore\Model\DataObject\AbstractObject;
use Pimcore\Model\Element\ElementInterface;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Lock\LockFactory;

/**
 * Find Parent (Advanced Fallback) strategy that can also take the element's position among its
 * siblings from a second, optional data source column. When that column is configured and the row
 * carries a non-negative number, the element gets that index and its parent is switched to index
 * sorting. Otherwise the element is placed exactly as the base strategy does.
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

    public function updateParent(ElementInterface $element, array $inputData): ElementInterface
    {
        $element = parent::updateParent($element, $inputData);

        if ($this->sortIndexDataSourceIndex === null) {
            return $element;
        }

        $sortIndex = $inputData[$this->sortIndexDataSourceIndex] ?? null;
        if (!$element instanceof AbstractObject || !is_numeric($sortIndex) || (int) $sortIndex < 0) {
            return $element;
        }

        $element->setIndex((int) $sortIndex);

        $parent = $element->getParent();
        if ($parent instanceof AbstractObject && $parent->getChildrenSortBy() !== AbstractObject::OBJECT_CHILDREN_SORT_BY_INDEX) {
            $this->switchParentToIndexSort($parent);
        }

        return $element;
    }

    /**
     * Written with SQL rather than a parent save: the importer runs rows in parallel and a save per
     * child would race the parent's own import and create a version each time. The in-memory parent
     * is updated too so listeners on the child's save see index mode.
     */
    private function switchParentToIndexSort(AbstractObject $parent): void
    {
        $this->db->executeStatement(
            'UPDATE objects SET childrenSortBy = ?, childrenSortOrder = ? WHERE id = ?',
            [AbstractObject::OBJECT_CHILDREN_SORT_BY_INDEX, AbstractObject::OBJECT_CHILDREN_SORT_ORDER_DEFAULT, $parent->getId()]
        );
        $parent->setChildrenSortBy(AbstractObject::OBJECT_CHILDREN_SORT_BY_INDEX);
        $parent->setChildrenSortOrder(AbstractObject::OBJECT_CHILDREN_SORT_ORDER_DEFAULT);
    }
}
