import React from "react";
import { Form, Select } from "@pimcore/studio-ui-bundle/components";
import { type DynamicTypeDataTargetRenderProps } from "../../common/types/DynamicTypeDataTargetRegistry";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function MultiselectMergeDataTargetSettings({
    classFieldOptions,
    settings,
    onChange,
}: DynamicTypeDataTargetRenderProps): React.JSX.Element {
    const { t } = useTranslation();
    const s = settings.settings ?? {};

    return (
      <Form.Item
        label={ t("data-importer-extensions.data-target.multiselect-merge.field-name") }
        required
      >
        <Select
          onChange={ (v) => onChange({ ...settings, settings: { ...s, fieldName: v } }) }
          options={ classFieldOptions }
          value={ s.fieldName }
        />
      </Form.Item>
    );
}
