import React from "react";
import { Input } from "antd";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";
import { Form, FormKit } from "@pimcore/studio-ui-bundle/components";
import { type LocationGroup, locationSettingsPath } from "../../../common/consts/resolver-settings-paths";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";

interface AdvancedParentWithFallbackResolverSettingsProps extends DynamicTypeResolverRenderProps {
    group: LocationGroup;
}

export function AdvancedParentWithFallbackResolverSettings({ group }: AdvancedParentWithFallbackResolverSettingsProps): React.JSX.Element {
    const { t } = useTranslation();
    const path = locationSettingsPath(group);

    return (
      <FormKit.Panel>
        <Form.Item
          extra={ t("data-importer-extensions.resolver.location-strategy.advanced-parent.help") }
          label={ t("data-importer-extensions.resolver.location-strategy.advanced-parent") }
          name={ [...path, "advancedParent"] }
          required
          rules={ [{ required: true, message: t("data-importer-extensions.resolver.location-strategy.advanced-parent.required") }] }
        >
          <Input />
        </Form.Item>
        <Form.Item
          extra={ t("data-importer-extensions.resolver.location-strategy.fallback-path.missing-value-help") }
          label={ t("data-importer-extensions.resolver.location-strategy.fallback-path") }
          name={ [...path, "fallbackPath"] }
        >
          <Input />
        </Form.Item>
      </FormKit.Panel>
    );
}
