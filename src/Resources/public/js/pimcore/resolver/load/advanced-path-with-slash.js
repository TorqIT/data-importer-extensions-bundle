pimcore.registerNS("pimcore.plugin.pimcoreDataImporterBundle.configuration.components.resolver.load.advancedPathWithSlash");
pimcore.plugin.pimcoreDataImporterBundle.configuration.components.resolver.load.advancedPathWithSlash = Class.create(
    pimcore.plugin.pimcoreDataImporterBundle.configuration.components.abstractOptionType, {
        type: "advancedPathWithSlash",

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
                        fieldLabel: t("plugin_pimcore_datahub_data_importer_configpanel_advanced_path"),
                        name: this.dataNamePrefix + "advancedPathWithSlash",
                        value: this.data.advancedPathWithSlash,
                        allowBlank: false,
                    },
                    ],
                });
            }

            return this.form;
        },
    }
);
