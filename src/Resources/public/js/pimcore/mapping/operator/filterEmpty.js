pimcore.registerNS("pimcore.plugin.pimcoreDataImporterBundle.configuration.components.mapping.operator.filterEmpty");
pimcore.plugin.pimcoreDataImporterBundle.configuration.components.mapping.operator.filterEmpty = Class.create(
    pimcore.plugin.pimcoreDataImporterBundle.configuration.components.mapping.abstractOperator, {
        type: "filterEmpty",
        getMenuGroup: function () {
            return this.menuGroups.dataManipulation;
        },
    }
);
