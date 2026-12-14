import React from "react";
import { Input } from "antd";
import { Form, FormKit } from "@pimcore/studio-ui-bundle/components";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function AdvancedPathLoadResolverSettings(_props: DynamicTypeResolverRenderProps): React.JSX.Element {
    const { t } = useTranslation();
    return (
      <FormKit.Panel>
        <Form.Item
          extra={ t("data-importer-extensions.resolver.loading-strategy.advanced-path.help") }
          label={ t("data-importer-extensions.resolver.loading-strategy.advanced-path") }
          name={ ["resolverConfig", "loadingStrategy", "settings", "advancedPath"] }
          required
          rules={ [{ required: true, message: t("data-importer-extensions.resolver.loading-strategy.advanced-path.required") }] }
        >
          <Input />
        </Form.Item>
      </FormKit.Panel>
    );
}
