import React from "react";
import { Checkbox, Form, Input } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

// Overrides core loadDataObject transformer. Adds createPath, publishOnCreate,
// and createIfNotFound settings on top of the core load-by-id behaviour.
// TODO: createPath should use a Pimcore object folder tree picker.

interface LoadOrCreateDataObjectTransformerConfig {
    createPath?: string;
    publishOnCreate?: boolean;
    createIfNotFound?: boolean;
}

interface LoadOrCreateDataObjectTransformerFormProps {
    settings: LoadOrCreateDataObjectTransformerConfig;
    onChange: (settings: LoadOrCreateDataObjectTransformerConfig) => void;
}

export const LoadOrCreateDataObjectTransformerForm = ({
    settings,
    onChange,
}: LoadOrCreateDataObjectTransformerFormProps): React.JSX.Element => {
    const { t } = useTranslation();
    const update = (key: string, value: any): void => {
        onChange({ ...settings, [key]: value });
    };

    return (
      <TransformerSettingsLayout>
        <Form.Item label={ t("data-importer-extensions.transformer.load-or-create-data-object.create-path") }>
          <Input
            onChange={ (e) => {
                        update("createPath", e.target.value);
                    } }
            placeholder="/"
            value={ settings.createPath ?? "/" }
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.transformer.load-or-create-data-object.publish-on-create") }>
          <Checkbox
            checked={ settings.publishOnCreate ?? false }
            onChange={ (e) => {
                        update("publishOnCreate", e.target.checked);
                    } }
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.transformer.load-or-create-data-object.create-if-not-found") }>
          <Checkbox
            checked={ settings.createIfNotFound ?? false }
            onChange={ (e) => {
                        update("createIfNotFound", e.target.checked);
                    } }
          />
        </Form.Item>
      </TransformerSettingsLayout>
    );
};
