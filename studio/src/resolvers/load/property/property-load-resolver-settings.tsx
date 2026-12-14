import React from "react";
import { Input } from "antd";
import { Form, FormKit } from "@pimcore/studio-ui-bundle/components";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function PropertyLoadResolverSettings(_props: DynamicTypeResolverRenderProps): React.JSX.Element {
    const { t } = useTranslation();
    return (
      <FormKit.Panel>
        <Form.Item
          label={ t("data-importer-extensions.resolver.loading-strategy.property-name") }
          name={ ["resolverConfig", "loadingStrategy", "settings", "propertyName"] }
          required
          rules={ [{ required: true, message: t("data-importer-extensions.resolver.loading-strategy.property-name.required") }] }
        >
          <Input />
        </Form.Item>
        <Form.Item
          extra={ t("data-importer-extensions.resolver.loading-strategy.value-index.help") }
          label={ t("data-importer-extensions.resolver.loading-strategy.value-index") }
          name={ ["resolverConfig", "loadingStrategy", "settings", "valueIndex"] }
        >
          <Input />
        </Form.Item>
      </FormKit.Panel>
    );
}
