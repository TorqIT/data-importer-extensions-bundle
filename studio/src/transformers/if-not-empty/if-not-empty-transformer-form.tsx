import React from "react";
import { Form, Input } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";

interface IfNotEmptyTransformerConfig {
    convertedValue?: string;
}

interface IfNotEmptyTransformerFormProps {
    settings: IfNotEmptyTransformerConfig;
    onChange: (settings: IfNotEmptyTransformerConfig) => void;
}

export const IfNotEmptyTransformerForm = ({ settings, onChange }: IfNotEmptyTransformerFormProps): React.JSX.Element => (
  <TransformerSettingsLayout>
    <Form.Item
      label="Value When Not Empty"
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
