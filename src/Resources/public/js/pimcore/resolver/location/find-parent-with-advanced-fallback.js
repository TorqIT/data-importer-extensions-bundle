pimcore.registerNS("pimcore.plugin.pimcoreDataImporterBundle.configuration.components.resolver.location.findParentWithAdvancedFallback");
pimcore.plugin.pimcoreDataImporterBundle.configuration.components.resolver.location.findParentWithAdvancedFallback = Class.create(
    pimcore.plugin.pimcoreDataImporterBundle.configuration.components.resolver.location.findParent, {
        type: "findParentWithAdvancedFallback",

        buildSettingsForm: function ($super) {
            if (!this.form) {
                $super();
                this.form.add({
                    xtype: "textfield",
                    fieldLabel: t("plugin_pimcore_datahub_data_importer_configpanel_advanced_fallback_parent"),
                    name: this.dataNamePrefix + "advancedFallbackParent",
                    value: this.data.advancedFallbackParent,
                    allowBlank: false,
                    labelWidth: 200,
                    width: 600,
                    msgTarget: "under",
                });
            }

            return this.form;
        },
    }
);
