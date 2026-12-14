import React from "react";
import { Input } from "antd";
import { Form, Switch } from "@pimcore/studio-ui-bundle/components";
import { type DynamicTypeDataTargetRenderProps } from "../../common/types/DynamicTypeDataTargetRegistry";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function ObjectBrickDataTargetSettings({
    settings,
    onChange,
}: DynamicTypeDataTargetRenderProps): React.JSX.Element {
    const { t } = useTranslation();
    const s = settings.settings ?? {};

    return (
      <>
        <Form.Item
          label={ t("data-importer-extensions.data-target.object-brick.brick-container-field") }
          required
        >
          <Input
            onChange={ (e) => onChange({ ...settings, settings: { ...s, fieldName: e.target.value } }) }
            value={ s.fieldName ?? "" }
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.data-target.object-brick.remove-bricks-of-other-types") }>
          <Switch
            checked={ s.removeOtherTypes ?? false }
            onChange={ (checked) => onChange({ ...settings, settings: { ...s, removeOtherTypes: checked } }) }
            size="small"
          />
        </Form.Item>
      </>
    );
}
