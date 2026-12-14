import React from "react";
import { Form, Input } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

interface AsTableTransformerConfig {
    columnDelimiter?: string;
    rowDelimiter?: string;
}

interface AsTableTransformerFormProps {
    settings: AsTableTransformerConfig;
    onChange: (settings: AsTableTransformerConfig) => void;
}

export const AsTableTransformerForm = ({ settings, onChange }: AsTableTransformerFormProps): React.JSX.Element => {
    const { t } = useTranslation();
    const update = (key: string, value: any): void => {
        onChange({ ...settings, [key]: value });
    };

    return (
      <TransformerSettingsLayout>
        <Form.Item label={ t("data-importer-extensions.transformer.as-table.column-delimiter") }>
          <Input
            onChange={ (e) => {
                        update("columnDelimiter", e.target.value);
                    } }
            value={ settings.columnDelimiter ?? "," }
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.transformer.as-table.row-delimiter") }>
          <Input
            onChange={ (e) => {
                        update("rowDelimiter", e.target.value);
                    } }
            value={ settings.rowDelimiter ?? "|" }
          />
        </Form.Item>
      </TransformerSettingsLayout>
    );
};
