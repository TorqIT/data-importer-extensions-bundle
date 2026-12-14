import React from "react";
import { Input } from "antd";
import { Form } from "@pimcore/studio-ui-bundle/components";
import { type DynamicTypeDataTargetRenderProps } from "../../common/types/DynamicTypeDataTargetRegistry";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function PropertyDataTargetSettings({
    settings,
    onChange,
}: DynamicTypeDataTargetRenderProps): React.JSX.Element {
    const { t } = useTranslation();
    const s = settings.settings ?? {};

    return (
      <Form.Item
        label={ t("data-importer-extensions.data-target.property.property-name") }
        required
      >
        <Input
          onChange={ (e) => onChange({ ...settings, settings: { ...s, propertyName: e.target.value } }) }
          value={ s.propertyName ?? "" }
        />
      </Form.Item>
    );
}
