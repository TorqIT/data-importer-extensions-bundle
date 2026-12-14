pimcore.registerNS("pimcore.plugin.pimcoreDataImporterBundle.configuration.components.resolver.location.findParentWithAdvancedFallbackAndSortIndex");
pimcore.plugin.pimcoreDataImporterBundle.configuration.components.resolver.location.findParentWithAdvancedFallbackAndSortIndex = Class.create(
    pimcore.plugin.pimcoreDataImporterBundle.configuration.components.resolver.location.findParent, {
        type: "findParentWithAdvancedFallbackAndSortIndex",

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
                this.form.add({
                    xtype: "combo",
                    fieldLabel: t("plugin_pimcore_datahub_data_importer_configpanel_sort_index_data_source_index"),
                    name: this.dataNamePrefix + "sortIndexDataSourceIndex",
                    value: this.data.sortIndexDataSourceIndex,
                    store: this.configItemRootContainer.columnHeaderStore,
                    displayField: "label",
                    valueField: "dataIndex",
                    forceSelection: false,
                    queryMode: "local",
                    triggerOnClick: false,
                    allowBlank: true,
                    emptyText: t("plugin_pimcore_datahub_data_importer_configpanel_sort_index_data_source_index_empty"),
                    labelWidth: 200,
                    width: 600,
                    msgTarget: "under",
                });
            }

            return this.form;
        },
    }
);
