import React from "react";
import { Form, Input } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";

interface AsHtmlListTransformerConfig {
    delimiter?: string;
}

interface AsHtmlListTransformerFormProps {
    settings: AsHtmlListTransformerConfig;
    onChange: (settings: AsHtmlListTransformerConfig) => void;
}

export const AsHtmlListTransformerForm = ({ settings, onChange }: AsHtmlListTransformerFormProps): React.JSX.Element => (
  <TransformerSettingsLayout>
    <Form.Item
      extra="Use \n, \r or \t for a line break or tab"
      label="Delimiter"
    >
      <Input
        onChange={ (e) => {
                    onChange({ ...settings, delimiter: e.target.value });
                } }
        value={ settings.delimiter ?? "|" }
      />
    </Form.Item>
  </TransformerSettingsLayout>
);
