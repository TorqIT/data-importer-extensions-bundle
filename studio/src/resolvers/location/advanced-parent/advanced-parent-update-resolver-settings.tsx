import React from "react";
import { Input } from "antd";
import { Form, FormKit } from "@pimcore/studio-ui-bundle/components";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function AdvancedParentUpdateResolverSettings(_props: DynamicTypeResolverRenderProps): React.JSX.Element {
    const { t } = useTranslation();
    return (
      <FormKit.Panel>
        <Form.Item
          extra={ t("data-importer-extensions.resolver.location-strategy.advanced-parent.help") }
          label={ t("data-importer-extensions.resolver.location-strategy.advanced-parent") }
          name={ ["resolverConfig", "locationUpdateStrategy", "settings", "advancedParent"] }
          required
          rules={ [{ required: true, message: t("data-importer-extensions.resolver.location-strategy.advanced-parent.required") }] }
        >
          <Input />
        </Form.Item>
        <Form.Item
          extra={ t("data-importer-extensions.resolver.location-strategy.fallback-path.unresolved-help") }
          label={ t("data-importer-extensions.resolver.location-strategy.fallback-path") }
          name={ ["resolverConfig", "locationUpdateStrategy", "settings", "fallbackPath"] }
        >
          <Input />
        </Form.Item>
      </FormKit.Panel>
    );
}
