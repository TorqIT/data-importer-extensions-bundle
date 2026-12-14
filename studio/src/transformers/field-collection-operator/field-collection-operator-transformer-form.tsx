import React from "react";
import { Form, Input } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

// TODO: Replace static input with an async Select that loads available FieldCollection types
// via the Pimcore API (GET /api/pimcore-studio/v1/classes/field-collection-definitions or similar).
// Field mappings should be rendered dynamically based on the selected FieldCollection's fields.

interface FieldCollectionOperatorTransformerConfig {
    fieldCollectionKey?: string;
    fieldMappings?: Record<string, string>;
}

interface FieldCollectionOperatorTransformerFormProps {
    settings: FieldCollectionOperatorTransformerConfig;
    onChange: (settings: FieldCollectionOperatorTransformerConfig) => void;
}

export const FieldCollectionOperatorTransformerForm = ({
    settings,
    onChange,
}: FieldCollectionOperatorTransformerFormProps): React.JSX.Element => {
    const { t } = useTranslation();

    return (
      <TransformerSettingsLayout>
        <Form.Item label={ t("data-importer-extensions.transformer.field-collection-operator.field-collection-key") }>
          <Input
            onChange={ (e) => {
                    onChange({ ...settings, fieldCollectionKey: e.target.value });
                } }
            placeholder={ t("data-importer-extensions.transformer.field-collection-operator.field-collection-key.placeholder") }
            value={ settings.fieldCollectionKey ?? "" }
          />
        </Form.Item>
      </TransformerSettingsLayout>
    );
};
