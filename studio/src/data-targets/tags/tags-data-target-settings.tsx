import React from "react";
import { Form, Switch } from "@pimcore/studio-ui-bundle/components";
import { type DynamicTypeDataTargetRenderProps } from "../../common/types/DynamicTypeDataTargetRegistry";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function TagsDataTargetSettings({
    settings,
    onChange,
}: DynamicTypeDataTargetRenderProps): React.JSX.Element {
    const { t } = useTranslation();
    const s = settings.settings ?? {};

    return (
      <>
        <Form.Item label={ t("data-importer-extensions.data-target.tags.remove-other-tags") }>
          <Switch
            checked={ s.removeOtherTags ?? false }
            onChange={ (checked) => onChange({ ...settings, settings: { ...s, removeOtherTags: checked } }) }
            size="small"
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.data-target.tags.create-tags-if-not-exists") }>
          <Switch
            checked={ s.createTagsIfNotExists ?? false }
            onChange={ (checked) => onChange({ ...settings, settings: { ...s, createTagsIfNotExists: checked } }) }
            size="small"
          />
        </Form.Item>
      </>
    );
}
