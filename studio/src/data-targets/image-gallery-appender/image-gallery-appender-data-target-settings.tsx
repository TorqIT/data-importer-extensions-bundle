import React from "react";
import { Form, Switch } from "@pimcore/studio-ui-bundle/components";
import { type DynamicTypeDataTargetRenderProps } from "../../common/types/DynamicTypeDataTargetRegistry";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function ImageGalleryAppenderDataTargetSettings({
    settings,
    onChange,
}: DynamicTypeDataTargetRenderProps): React.JSX.Element {
    const { t } = useTranslation();
    const s = settings.settings ?? {};

    return (
      <Form.Item label={ t("data-importer-extensions.data-target.image-gallery-appender.include-duplicates") }>
        <Switch
          checked={ s.includeDuplicates ?? false }
          onChange={ (checked) => onChange({ ...settings, settings: { ...s, includeDuplicates: checked } }) }
          size="small"
        />
      </Form.Item>
    );
}
