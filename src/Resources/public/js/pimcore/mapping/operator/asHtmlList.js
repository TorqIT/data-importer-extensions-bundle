pimcore.registerNS("pimcore.plugin.pimcoreDataImporterBundle.configuration.components.mapping.operator.asHtmlList");
pimcore.plugin.pimcoreDataImporterBundle.configuration.components.mapping.operator.asHtmlList = Class.create(
    pimcore.plugin.pimcoreDataImporterBundle.configuration.components.mapping.abstractOperator, {
        type: "asHtmlList",
        getMenuGroup: function () {
            return this.menuGroups.dataManipulation;
        },
        getFormItems: function () {
            return [
                {
                    xtype: "textfield",
                    fieldLabel: t("plugin_pimcore_datahub_data_importer_configpanel_transformation_pipeline_asHtmlList_delimiter"),
                    value: this.data.settings && this.data.settings.delimiter ? this.data.settings.delimiter : "|",
                    name: "settings.delimiter",
                    listeners: {
                        change: this.inputChangePreviewUpdate.bind(this),
                    },
                },
            ];
        },
    }
);
