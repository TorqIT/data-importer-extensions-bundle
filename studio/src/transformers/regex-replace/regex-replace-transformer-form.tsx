import React from "react";
import { Form, Input } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

interface RegexReplaceTransformerConfig {
    search?: string;
    replace?: string;
}

interface RegexReplaceTransformerFormProps {
    settings: RegexReplaceTransformerConfig;
    onChange: (settings: RegexReplaceTransformerConfig) => void;
}

export const RegexReplaceTransformerForm = ({
    settings,
    onChange,
}: RegexReplaceTransformerFormProps): React.JSX.Element => {
    const { t } = useTranslation();
    const update = (key: string, value: string): void => {
        onChange({ ...settings, [key]: value });
    };

    return (
      <TransformerSettingsLayout>
        <Form.Item label={ t("data-importer-extensions.transformer.regex-replace.pattern") }>
          <Input
            onChange={ (e) => {
                        update("search", e.target.value);
                    } }
            value={ settings.search ?? "" }
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.transformer.regex-replace.replace") }>
          <Input
            onChange={ (e) => {
                        update("replace", e.target.value);
                    } }
            value={ settings.replace ?? "" }
          />
        </Form.Item>
      </TransformerSettingsLayout>
    );
};
