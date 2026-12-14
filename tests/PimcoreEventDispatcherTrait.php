<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Tests;

use Pimcore;
use Symfony\Component\DependencyInjection\Container;
use Symfony\Component\EventDispatcher\EventDispatcher;
use Symfony\Component\HttpKernel\KernelInterface;

/**
 * Element\Service::getValidKey() dispatches an event through Pimcore's container, so tests that
 * build element keys need a kernel that can hand out an event dispatcher.
 */
trait PimcoreEventDispatcherTrait
{
    private function bootEventDispatcher(): void
    {
        $container = new Container();
        $container->set('event_dispatcher', new EventDispatcher());

        $kernel = $this->createStub(KernelInterface::class);
        $kernel->method('getContainer')->willReturn($container);

        Pimcore::setKernel($kernel);
    }
}
