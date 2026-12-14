import React from "react";
import { Checkbox, Form, Input, Select } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

// Overrides core quantityValueArray (no-settings) with unit configuration.
// TODO: staticUnitSelect should be an async Select loaded from the Pimcore units API.

const UNIT_SOURCE_OPTIONS = [
    { value: "id", label: "data-importer-extensions.transformer.quantity-value-array.unit-id" },
    { value: "abbreviation", label: "data-importer-extensions.transformer.quantity-value-array.abbreviation" },
];

interface QuantityValueArrayTransformerConfig {
    staticUnitSelect?: string | null;
    unitSourceSelect?: string;
    unitNullIfNoValueCheckbox?: boolean;
}

interface QuantityValueArrayTransformerFormProps {
    settings: QuantityValueArrayTransformerConfig;
    onChange: (settings: QuantityValueArrayTransformerConfig) => void;
}

export const QuantityValueArrayTransformerForm = ({
    settings,
    onChange,
}: QuantityValueArrayTransformerFormProps): React.JSX.Element => {
    const { t } = useTranslation();
    const update = (key: string, value: any): void => {
        onChange({ ...settings, [key]: value });
    };

    return (
      <TransformerSettingsLayout>
        <Form.Item
          extra="TODO: replace with async unit picker from Pimcore API"
          label={ t("data-importer-extensions.transformer.quantity-value-array.static-unit-id") }
        >
          <Input
            onChange={ (e) => {
                        update("staticUnitSelect", e.target.value || null);
                    } }
            placeholder={ t("data-importer-extensions.transformer.quantity-value-array.static-unit-id.placeholder") }
            value={ settings.staticUnitSelect ?? "" }
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.transformer.quantity-value-array.unit-source") }>
          <Select
            onChange={ (v) => {
                        update("unitSourceSelect", v);
                    } }
            options={ UNIT_SOURCE_OPTIONS.map((option) => ({ ...option, label: t(option.label) })) }
            value={ settings.unitSourceSelect ?? "id" }
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.transformer.quantity-value-array.null-if-no-value") }>
          <Checkbox
            checked={ settings.unitNullIfNoValueCheckbox ?? false }
            onChange={ (e) => {
                        update("unitNullIfNoValueCheckbox", e.target.checked);
                    } }
          />
        </Form.Item>
      </TransformerSettingsLayout>
    );
};
