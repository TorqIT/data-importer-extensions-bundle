pimcore.registerNS("pimcore.plugin.pimcoreDataImporterBundle.configuration.components.mapping.operator.ifNotEmpty");
pimcore.plugin.pimcoreDataImporterBundle.configuration.components.mapping.operator.ifNotEmpty = Class.create(
    pimcore.plugin.pimcoreDataImporterBundle.configuration.components.mapping.abstractOperator, {
        type: "ifNotEmpty",
        getMenuGroup: function () {
            return this.menuGroups.dataManipulation;
        },
        getFormItems: function () {
            return [
                {
                    xtype: "textfield",
                    fieldLabel: t("plugin_pimcore_datahub_data_importer_configpanel_transformation_pipeline_ifNotEmpty_convertedValue"),
                    value: this.data.settings && this.data.settings.convertedValue ? this.data.settings.convertedValue : "",
                    name: "settings.convertedValue",
                    listeners: {
                        change: this.inputChangePreviewUpdate.bind(this),
                    },
                },
            ];
        },
    }
);
