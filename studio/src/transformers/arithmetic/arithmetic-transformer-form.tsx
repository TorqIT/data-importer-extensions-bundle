import React from "react";
import { Form, Input, Select } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

const ARITHMETIC_OPERATORS = [
    { value: "Addition", label: "data-importer-extensions.transformer.arithmetic.addition" },
    { value: "Subtraction", label: "data-importer-extensions.transformer.arithmetic.subtraction" },
    { value: "Multiplication", label: "data-importer-extensions.transformer.arithmetic.multiplication" },
    { value: "Division", label: "data-importer-extensions.transformer.arithmetic.division" },
];

interface ArithmeticTransformerConfig {
    arithmeticOperator?: string;
    staticNumber?: string | number;
}

interface ArithmeticTransformerFormProps {
    settings: ArithmeticTransformerConfig;
    onChange: (settings: ArithmeticTransformerConfig) => void;
}

export const ArithmeticTransformerForm = ({
    settings,
    onChange,
}: ArithmeticTransformerFormProps): React.JSX.Element => {
    const { t } = useTranslation();
    const update = (key: string, value: any): void => {
        onChange({ ...settings, [key]: value });
    };

    return (
      <TransformerSettingsLayout>
        <Form.Item label={ t("data-importer-extensions.transformer.arithmetic.arithmetic-operator") }>
          <Select
            onChange={ (v) => {
                        update("arithmeticOperator", v);
                    } }
            options={ ARITHMETIC_OPERATORS.map((option) => ({ ...option, label: t(option.label) })) }
            value={ settings.arithmeticOperator ?? "Addition" }
          />
        </Form.Item>
        <Form.Item label={ t("data-importer-extensions.transformer.arithmetic.static-number") }>
          <Input
            onChange={ (e) => {
                        update("staticNumber", e.target.value);
                    } }
            value={ String(settings.staticNumber ?? 0) }
          />
        </Form.Item>
      </TransformerSettingsLayout>
    );
};
