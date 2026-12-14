<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Tests\Mapping\Operator\Simple;

use PHPUnit\Framework\TestCase;
use Pimcore\Bundle\DataImporterBundle\Mapping\Operator\AbstractOperator;
use ReflectionMethod;
use ReflectionNamedType;

abstract class OperatorTestCase extends TestCase
{
    /**
     * @template T of AbstractOperator
     *
     * @param class-string<T> $class
     *
     * @return T
     */
    protected function operator(string $class, array $settings = []): AbstractOperator
    {
        // The application logger class moved between data importer versions.
        $loggerType = (new ReflectionMethod(AbstractOperator::class, '__construct'))->getParameters()[0]->getType();
        self::assertInstanceOf(ReflectionNamedType::class, $loggerType);

        $operator = new $class($this->createStub($loggerType->getName()));
        $operator->setSettings($settings);

        return $operator;
    }
}
