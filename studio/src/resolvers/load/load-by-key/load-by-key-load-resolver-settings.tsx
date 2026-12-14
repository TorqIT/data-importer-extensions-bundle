import React from "react";
import { Input } from "antd";
import { Form, FormKit, Select, Switch } from "@pimcore/studio-ui-bundle/components";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function LoadByKeyLoadResolverSettings({ columnHeaderOptions }: DynamicTypeResolverRenderProps): React.JSX.Element {
    const { t } = useTranslation();
    return (
      <FormKit.Panel>
        <Form.Item
          label={ t("data-importer-extensions.resolver.loading-strategy.data-source-index") }
          name={ ["resolverConfig", "loadingStrategy", "settings", "dataSourceIndex"] }
        >
          <Select
            options={ columnHeaderOptions }
            showSearch
          />
        </Form.Item>
        <Form.Item
          extra={ t("data-importer-extensions.resolver.loading-strategy.search-path.help") }
          label={ t("data-importer-extensions.resolver.loading-strategy.search-path") }
          name={ ["resolverConfig", "loadingStrategy", "settings", "searchPath"] }
        >
          <Input placeholder={ t("data-importer-extensions.resolver.loading-strategy.search-path.placeholder") } />
        </Form.Item>
        <Form.Item
          name={ ["resolverConfig", "loadingStrategy", "settings", "includeUnpublished"] }
          valuePropName="checked"
        >
          <Switch
            labelRight={ t("data-importer-extensions.resolver.loading-strategy.include-unpublished") }
            size="small"
          />
        </Form.Item>
      </FormKit.Panel>
    );
}
