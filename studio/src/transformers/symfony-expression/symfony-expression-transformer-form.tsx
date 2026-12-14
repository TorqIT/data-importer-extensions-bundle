import React from "react";
import { Input } from "antd";
import { Form } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

interface SymfonyExpressionTransformerConfig {
    expression?: string;
}

interface SymfonyExpressionTransformerFormProps {
    settings: SymfonyExpressionTransformerConfig;
    onChange: (settings: SymfonyExpressionTransformerConfig) => void;
}

export const SymfonyExpressionTransformerForm = ({
    settings,
    onChange,
}: SymfonyExpressionTransformerFormProps): React.JSX.Element => {
    const { t } = useTranslation();

    return (
      <TransformerSettingsLayout>
        <Form.Item
          extra={ t("data-importer-extensions.transformer.symfony-expression.expression.help") }
          label={ t("data-importer-extensions.transformer.symfony-expression.expression") }
        >
          <Input.TextArea
            onChange={ (e) => {
                    onChange({ ...settings, expression: e.target.value });
                } }
            placeholder={ t("data-importer-extensions.transformer.symfony-expression.expression.placeholder") }
            rows={ 4 }
            value={ settings.expression ?? "" }
          />
        </Form.Item>
      </TransformerSettingsLayout>
    );
};
