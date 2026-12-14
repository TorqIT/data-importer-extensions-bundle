import React from "react";
import { Form, Select, Switch } from "@pimcore/studio-ui-bundle/components";
import { type DynamicTypeDataTargetRenderProps } from "../../common/types/DynamicTypeDataTargetRegistry";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function AdvancedClassificationStoreDataTargetSettings({
    classFieldOptions,
    settings,
    onChange,
}: DynamicTypeDataTargetRenderProps): React.JSX.Element {
    const { t } = useTranslation();
    const s = settings.settings ?? {};
    const writeIfTargetIsNotEmpty = s.writeIfTargetIsNotEmpty ?? true;

    return (
      <>
        <Form.Item label={ t("data-importer-extensions.data-target.advanced-classification-store.field-name") }>
          <Select
            onChange={ (v) => onChange({ ...settings, settings: { ...s, fieldName: v } }) }
            options={ classFieldOptions }
            value={ s.fieldName }
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.data-target.advanced-classification-store.write-if-target-is-not-empty") }>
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
        <Form.Item label={ t("data-importer-extensions.data-target.advanced-classification-store.write-if-source-is-empty") }>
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
