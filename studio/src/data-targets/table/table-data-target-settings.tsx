import React from "react";
import { Input } from "antd";
import { Form, Switch } from "@pimcore/studio-ui-bundle/components";
import { type DynamicTypeDataTargetRenderProps } from "../../common/types/DynamicTypeDataTargetRegistry";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function TableDataTargetSettings({
    settings,
    onChange,
}: DynamicTypeDataTargetRenderProps): React.JSX.Element {
    const { t } = useTranslation();
    const s = settings.settings ?? {};

    return (
      <>
        <Form.Item label={ t("data-importer-extensions.data-target.table.field-name") }>
          <Input
            onChange={ (e) => onChange({ ...settings, settings: { ...s, fieldName: e.target.value } }) }
            value={ s.fieldName ?? "" }
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.data-target.table.write-if-target-is-not-empty") }>
          <Switch
            checked={ s.writeIfTargetIsNotEmpty ?? true }
            onChange={ (checked) => onChange({ ...settings, settings: { ...s, writeIfTargetIsNotEmpty: checked } }) }
            size="small"
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.data-target.table.write-if-source-is-empty") }>
          <Switch
            checked={ s.writeIfSourceIsEmpty ?? false }
            onChange={ (checked) => onChange({ ...settings, settings: { ...s, writeIfSourceIsEmpty: checked } }) }
            size="small"
          />
        </Form.Item>
      </>
    );
}
