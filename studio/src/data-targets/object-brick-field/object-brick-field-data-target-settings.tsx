import React from "react";
import { Input } from "antd";
import { Form, Switch } from "@pimcore/studio-ui-bundle/components";
import { type DynamicTypeDataTargetRenderProps } from "../../common/types/DynamicTypeDataTargetRegistry";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function ObjectBrickFieldDataTargetSettings({
    settings,
    onChange,
}: DynamicTypeDataTargetRenderProps): React.JSX.Element {
    const { t } = useTranslation();
    const s = settings.settings ?? {};
    const writeIfTargetIsNotEmpty = s.writeIfTargetIsNotEmpty ?? true;

    return (
      <>
        <Form.Item
          label={ t("data-importer-extensions.data-target.object-brick-field.brick-container-field") }
          required
        >
          <Input
            onChange={ (e) => onChange({ ...settings, settings: { ...s, brickField: e.target.value } }) }
            value={ s.brickField ?? "" }
          />
        </Form.Item>
        <Form.Item
          label={ t("data-importer-extensions.data-target.object-brick-field.brick-attribute") }
          required
        >
          <Input
            onChange={ (e) => onChange({ ...settings, settings: { ...s, fieldName: e.target.value } }) }
            value={ s.fieldName ?? "" }
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.data-target.object-brick-field.write-if-target-is-not-empty") }>
          <Switch
            checked={ writeIfTargetIsNotEmpty }
            onChange={ (checked) =>
                        onChange({
                            ...settings,
                            settings: {
                                ...s,
                                writeIfTargetIsNotEmpty: checked,
                                writeIfSourceIsEmpty: checked ? s.writeIfSourceIsEmpty : false,
                            },
                        })
                    }
            size="small"
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.data-target.object-brick-field.write-if-source-is-empty") }>
          <Switch
            checked={ s.writeIfSourceIsEmpty ?? false }
            disabled={ !writeIfTargetIsNotEmpty }
            onChange={ (checked) => onChange({ ...settings, settings: { ...s, writeIfSourceIsEmpty: checked } }) }
            size="small"
          />
        </Form.Item>
      </>
    );
}
