pimcore.registerNS("pimcore.plugin.pimcoreDataImporterBundle.configuration.components.resolver.location.advancedParentWithFallback");
pimcore.plugin.pimcoreDataImporterBundle.configuration.components.resolver.location.advancedParentWithFallback = Class.create(
    pimcore.plugin.pimcoreDataImporterBundle.configuration.components.abstractOptionType, {
        type: "advancedParentWithFallback",

        buildSettingsForm: function () {
            if (!this.form) {
                this.form = Ext.create("DataHub.DataImporter.StructuredValueForm", {
                    defaults: {
                        labelWidth: 200,
                        width: 600,
                        msgTarget: "under",
                    },
                    border: false,
                    items: [
                    {
                        xtype: "textfield",
                        fieldLabel: t("plugin_pimcore_datahub_data_importer_configpanel_advanced_parent_path"),
                        name: this.dataNamePrefix + "advancedParent",
                        value: this.data.advancedParent,
                        allowBlank: false,
                    },
                    {
                        xtype: "textfield",
                        fieldLabel: t("plugin_pimcore_datahub_data_importer_configpanel_fallback_path"),
                        name: this.dataNamePrefix + "fallbackPath",
                        value: this.data.fallbackPath,
                        allowBlank: true,
                    },
                    ],
                });
            }

            return this.form;
        },
    }
);
