import React from "react";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";
import { Form, Input } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";

interface IndexAtTransformerConfig {
    index?: string;
}

interface IndexAtTransformerFormProps {
    settings: IndexAtTransformerConfig;
    onChange: (settings: IndexAtTransformerConfig) => void;
}

export const IndexAtTransformerForm = ({ settings, onChange }: IndexAtTransformerFormProps): React.JSX.Element => {
    const { t } = useTranslation();

    return (
      <TransformerSettingsLayout>
        <Form.Item
          label={ t("data-importer-extensions.transformer.index-at.index") }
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
};
