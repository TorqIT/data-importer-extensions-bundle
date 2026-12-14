pimcore.registerNS("pimcore.plugin.pimcoreDataImporterBundle.configuration.components.mapping.operator.indexAt");
pimcore.plugin.pimcoreDataImporterBundle.configuration.components.mapping.operator.indexAt = Class.create(
    pimcore.plugin.pimcoreDataImporterBundle.configuration.components.mapping.abstractOperator, {
        type: "indexAt",
        getMenuGroup: function () {
            return this.menuGroups.dataManipulation;
        },
        getFormItems: function () {
            return [
                {
                    xtype: "textfield",
                    fieldLabel: t("plugin_pimcore_datahub_data_importer_configpanel_transformation_pipeline_indexAt_index"),
                    value: this.data.settings && this.data.settings.index ? this.data.settings.index : "",
                    name: "settings.index",
                    listeners: {
                        change: this.inputChangePreviewUpdate.bind(this),
                    },
                },
            ];
        },
    }
);
