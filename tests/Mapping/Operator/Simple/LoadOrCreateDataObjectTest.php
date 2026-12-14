<?php

declare(strict_types=1);

namespace TorqIT\DataImporterExtensionsBundle\Tests\Mapping\Operator\Simple;

use PHPUnit\Framework\TestCase;
use Pimcore\Bundle\DataImporterBundle\Mapping\Operator\Simple\LoadDataObject;
use ReflectionClass;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Yaml\Yaml;
use TorqIT\DataImporterExtensionsBundle\Mapping\Operator\Simple\LoadOrCreateDataObject;

class LoadOrCreateDataObjectTest extends TestCase
{
    public function testIsRegisteredUnderItsOwnType(): void
    {
        $types = [];
        foreach ((new ReflectionClass(LoadOrCreateDataObject::class))->getAttributes(AutoconfigureTag::class) as $attribute) {
            $arguments = $attribute->getArguments();
            if (($arguments['name'] ?? null) === 'pimcore.datahub.data_importer.operator') {
                $types[] = $arguments['attributes']['type'] ?? null;
            }
        }

        self::assertSame(['loadOrCreateDataObject'], $types);
    }

    public function testTheCoreLoadDataObjectOperatorIsNotReplaced(): void
    {
        $services = Yaml::parseFile(dirname(__DIR__, 4) . '/src/Resources/config/services.yml')['services'];

        self::assertArrayNotHasKey(LoadDataObject::class, $services);
        foreach ($services as $id => $definition) {
            foreach ($definition['tags'] ?? [] as $tag) {
                self::assertNotSame('loadDataObject', $tag['type'] ?? null, "Service $id is tagged as loadDataObject");
            }
        }
    }
}
