import React from "react";
import { Checkbox, Form, Input } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

interface ArrayValTransformerConfig {
    index?: string | number;
    recursiveSearch?: boolean;
    returnNullIfNotFound?: boolean;
}

interface ArrayValTransformerFormProps {
    settings: ArrayValTransformerConfig;
    onChange: (settings: ArrayValTransformerConfig) => void;
}

export const ArrayValTransformerForm = ({ settings, onChange }: ArrayValTransformerFormProps): React.JSX.Element => {
    const { t } = useTranslation();
    const update = (key: string, value: any): void => {
        onChange({ ...settings, [key]: value });
    };

    return (
      <TransformerSettingsLayout>
        <Form.Item label={ t("data-importer-extensions.transformer.array-val.array-value-index-or-key") }>
          <Input
            onChange={ (e) => {
                        update("index", e.target.value);
                    } }
            value={ String(settings.index ?? 0) }
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.transformer.array-val.search-arrays-recursive") }>
          <Checkbox
            checked={ settings.recursiveSearch ?? false }
            onChange={ (e) => {
                        update("recursiveSearch", e.target.checked);
                    } }
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.transformer.array-val.return-null-if-key-nonexistent") }>
          <Checkbox
            checked={ settings.returnNullIfNotFound ?? false }
            onChange={ (e) => {
                        update("returnNullIfNotFound", e.target.checked);
                    } }
          />
        </Form.Item>
      </TransformerSettingsLayout>
    );
};
