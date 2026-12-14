import React from "react";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";
import { Form, Input } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";

interface IfNotEmptyTransformerConfig {
    convertedValue?: string;
}

interface IfNotEmptyTransformerFormProps {
    settings: IfNotEmptyTransformerConfig;
    onChange: (settings: IfNotEmptyTransformerConfig) => void;
}

export const IfNotEmptyTransformerForm = ({ settings, onChange }: IfNotEmptyTransformerFormProps): React.JSX.Element => {
    const { t } = useTranslation();

    return (
      <TransformerSettingsLayout>
        <Form.Item
          label={ t("data-importer-extensions.transformer.if-not-empty.converted-value") }
        >
          <Input
            onChange={ (e) => {
                      onChange({ ...settings, convertedValue: e.target.value });
                  } }
            value={ settings.convertedValue ?? "" }
          />
        </Form.Item>
      </TransformerSettingsLayout>
    );
};
