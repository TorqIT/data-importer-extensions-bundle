import React from "react";
import { Input } from "antd";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";
import { Form, FormKit } from "@pimcore/studio-ui-bundle/components";
import { LOADING_SETTINGS_PATH } from "../../../common/consts/resolver-settings-paths";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";

export function AdvancedPathWithSlashLoadResolverSettings(_props: DynamicTypeResolverRenderProps): React.JSX.Element {
    const { t } = useTranslation();

    return (
      <FormKit.Panel>
        <Form.Item
          extra={ t("data-importer-extensions.resolver.loading-strategy.advanced-path-with-slash.help") }
          label={ t("data-importer-extensions.resolver.loading-strategy.advanced-path") }
          name={ [...LOADING_SETTINGS_PATH, "advancedPathWithSlash"] }
          required
          rules={ [{ required: true, message: t("data-importer-extensions.resolver.loading-strategy.advanced-path.required") }] }
        >
          <Input />
        </Form.Item>
      </FormKit.Panel>
    );
}
