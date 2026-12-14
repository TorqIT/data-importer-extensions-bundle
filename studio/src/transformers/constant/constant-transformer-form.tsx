import React from "react";
import { Form, Input } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

interface ConstantTransformerConfig {
    constant?: string;
}

interface ConstantTransformerFormProps {
    settings: ConstantTransformerConfig;
    onChange: (settings: ConstantTransformerConfig) => void;
}

export const ConstantTransformerForm = ({ settings, onChange }: ConstantTransformerFormProps): React.JSX.Element => {
    const { t } = useTranslation();

    return (
      <TransformerSettingsLayout>
        <Form.Item label={ t("data-importer-extensions.transformer.constant.constant-value") }>
          <Input
            onChange={ (e) => {
                    onChange({ ...settings, constant: e.target.value });
                } }
            value={ settings.constant ?? "" }
          />
        </Form.Item>
      </TransformerSettingsLayout>
    );
};
