import React from "react";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";
import { Form, Input } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";

interface AsHtmlListTransformerConfig {
    delimiter?: string;
}

interface AsHtmlListTransformerFormProps {
    settings: AsHtmlListTransformerConfig;
    onChange: (settings: AsHtmlListTransformerConfig) => void;
}

export const AsHtmlListTransformerForm = ({ settings, onChange }: AsHtmlListTransformerFormProps): React.JSX.Element => {
    const { t } = useTranslation();

    return (
      <TransformerSettingsLayout>
        <Form.Item
          extra={ t("data-importer-extensions.transformer.as-html-list.delimiter.help") }
          label={ t("data-importer-extensions.transformer.as-html-list.delimiter") }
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
};
