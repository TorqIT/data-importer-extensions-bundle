import React from "react";
import { Input } from "antd";
import { Form } from "@pimcore/studio-ui-bundle/components";
import { type DynamicTypeDataTargetRenderProps } from "../../common/types/DynamicTypeDataTargetRegistry";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function DynamicLocalizedFieldDataTargetSettings({
    settings,
    onChange,
}: DynamicTypeDataTargetRenderProps): React.JSX.Element {
    const { t } = useTranslation();
    const s = settings.settings ?? {};

    return (
      <Form.Item label={ t("data-importer-extensions.data-target.dynamic-localized-field.field-name") }>
        <Input
          onChange={ (e) => onChange({ ...settings, settings: { ...s, fieldName: e.target.value } }) }
          value={ s.fieldName ?? "" }
        />
      </Form.Item>
    );
}
