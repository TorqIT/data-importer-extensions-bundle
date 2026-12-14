import React from "react";
import { Form, Input } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";

interface IndexAtTransformerConfig {
    index?: string;
}

interface IndexAtTransformerFormProps {
    settings: IndexAtTransformerConfig;
    onChange: (settings: IndexAtTransformerConfig) => void;
}

export const IndexAtTransformerForm = ({ settings, onChange }: IndexAtTransformerFormProps): React.JSX.Element => (
  <TransformerSettingsLayout>
    <Form.Item
      label="Index / Key"
    >
      <Input
        onChange={ (e) => {
                    onChange({ ...settings, index: e.target.value });
                } }
        value={ settings.index ?? "" }
      />
    </Form.Item>
  </TransformerSettingsLayout>
);
