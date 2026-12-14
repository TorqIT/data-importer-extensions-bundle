import React from "react";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";
import { useClassDefinitionCollectionQuery } from "@pimcore/studio-ui-bundle/api/class-definition";
import { Form, Input, Select, Switch } from "@pimcore/studio-ui-bundle/components";
import { useSettings } from "@pimcore/studio-ui-bundle/modules/app";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";
import { useClassAttributes } from "../../common/hooks/useClassAttributes";

// TODO: createPath should use a Pimcore object folder tree picker.

const TRANSLATION_PREFIX = "data-importer-extensions.transformer.load-or-create-data-object";
const ATTRIBUTE_STRATEGY = "attribute";
const SYSTEM_ATTRIBUTES = new Set(["id", "path", "key"]);

interface LoadOrCreateDataObjectTransformerConfig {
    loadStrategy?: string;
    attributeDataObjectClassId?: string;
    attributeName?: string;
    partialMatch?: boolean;
    attributeLanguage?: string;
    loadUnpublished?: boolean;
    createIfNotFound?: boolean;
    createPath?: string;
    publishOnCreate?: boolean;
}

interface LoadOrCreateDataObjectTransformerFormProps {
    settings: LoadOrCreateDataObjectTransformerConfig;
    onChange: (settings: LoadOrCreateDataObjectTransformerConfig) => void;
}

function filterByLabel(input: string, option?: { label?: unknown }): boolean {
    return String(option?.label ?? "")
        .toLowerCase()
        .includes(input.toLowerCase());
}

export const LoadOrCreateDataObjectTransformerForm = ({
    settings,
    onChange,
}: LoadOrCreateDataObjectTransformerFormProps): React.JSX.Element => {
    const { t } = useTranslation();
    const update = (changes: LoadOrCreateDataObjectTransformerConfig): void => {
        onChange({ ...settings, ...changes });
    };

    const loadStrategy = settings.loadStrategy ?? "id";
    const usesAttribute = loadStrategy === ATTRIBUTE_STRATEGY;
    const classId = settings.attributeDataObjectClassId ?? "";
    const attributeName = settings.attributeName ?? "";
    const createIfNotFound = settings.createIfNotFound ?? false;

    const appSettings = useSettings();
    const languageOptions = ((appSettings.validLanguages ?? []) as string[]).map((locale) => ({
        value: locale,
        label: locale,
    }));

    const { data: classDefinitions, isLoading: isLoadingClasses } = useClassDefinitionCollectionQuery();
    const classOptions = (classDefinitions?.items ?? []).map((definition) => ({
        value: definition.id,
        label: definition.name,
    }));

    const { attributes, isLoading: isLoadingAttributes } = useClassAttributes(usesAttribute ? classId : undefined);
    const attributeIsLocalized = attributes.find((attribute) => attribute.value === attributeName)?.localized ?? false;
    const canMatchPartially = attributeName !== "" && !SYSTEM_ATTRIBUTES.has(attributeName);

    const changeLoadStrategy = (strategy: string): void => {
        if (strategy === ATTRIBUTE_STRATEGY) {
            update({ loadStrategy: strategy });
            return;
        }

        // Only the attribute strategy can load by class, and only it can create a missing object.
        update({
            loadStrategy: strategy,
            attributeDataObjectClassId: undefined,
            attributeName: undefined,
            partialMatch: undefined,
            attributeLanguage: undefined,
            loadUnpublished: undefined,
            createIfNotFound: undefined,
            createPath: undefined,
            publishOnCreate: undefined,
        });
    };

    return (
      <TransformerSettingsLayout>
        <Form.Item label={ t(`${TRANSLATION_PREFIX}.load-strategy`) }>
          <Select
            onChange={ changeLoadStrategy }
            options={ [
                { value: "id", label: t(`${TRANSLATION_PREFIX}.load-strategy.id`) },
                { value: "path", label: t(`${TRANSLATION_PREFIX}.load-strategy.path`) },
                { value: ATTRIBUTE_STRATEGY, label: t(`${TRANSLATION_PREFIX}.load-strategy.attribute`) },
            ] }
            value={ loadStrategy }
          />
        </Form.Item>
        { usesAttribute && (
          <>
            <Form.Item label={ t(`${TRANSLATION_PREFIX}.class`) }>
              <Select
                filterOption={ filterByLabel }
                loading={ isLoadingClasses }
                onChange={ (value: string) => {
                          update({ attributeDataObjectClassId: value, attributeName: undefined });
                      } }
                options={ classOptions }
                showSearch
                value={ classId !== "" ? classId : undefined }
              />
            </Form.Item>
            <Form.Item label={ t(`${TRANSLATION_PREFIX}.attribute-name`) }>
              <Select
                filterOption={ filterByLabel }
                loading={ isLoadingAttributes }
                onChange={ (value: string) => {
                          update({ attributeName: value });
                      } }
                options={ attributes }
                showSearch
                value={ attributeName !== "" ? attributeName : undefined }
              />
            </Form.Item>
            { canMatchPartially && (
              <Form.Item>
                <Switch
                  checked={ settings.partialMatch ?? false }
                  labelRight={ t(`${TRANSLATION_PREFIX}.partial-match`) }
                  onChange={ (checked) => {
                            update({ partialMatch: checked });
                        } }
                  size="small"
                />
              </Form.Item>
            ) }
            { attributeIsLocalized && (
              <Form.Item label={ t(`${TRANSLATION_PREFIX}.language`) }>
                <Select
                  onChange={ (value: string) => {
                            update({ attributeLanguage: value });
                        } }
                  options={ languageOptions }
                  value={ settings.attributeLanguage }
                />
              </Form.Item>
            ) }
            <Form.Item>
              <Switch
                checked={ createIfNotFound || (settings.loadUnpublished ?? false) }
                disabled={ createIfNotFound }
                labelRight={ t(`${TRANSLATION_PREFIX}.load-unpublished`) }
                onChange={ (checked) => {
                          update({ loadUnpublished: checked });
                      } }
                size="small"
              />
            </Form.Item>
            <Form.Item>
              <Switch
                checked={ createIfNotFound }
                labelRight={ t(`${TRANSLATION_PREFIX}.create-if-not-found`) }
                onChange={ (checked) => {
                          update(checked ? { createIfNotFound: true, loadUnpublished: true } : { createIfNotFound: false });
                      } }
                size="small"
              />
            </Form.Item>
            { createIfNotFound && (
              <>
                <Form.Item label={ t(`${TRANSLATION_PREFIX}.create-path`) }>
                  <Input
                    onChange={ (e) => {
                              update({ createPath: e.target.value });
                          } }
                    placeholder="/"
                    value={ settings.createPath ?? "/" }
                  />
                </Form.Item>
                <Form.Item>
                  <Switch
                    checked={ settings.publishOnCreate ?? false }
                    labelRight={ t(`${TRANSLATION_PREFIX}.publish-on-create`) }
                    onChange={ (checked) => {
                              update({ publishOnCreate: checked });
                          } }
                    size="small"
                  />
                </Form.Item>
              </>
            ) }
          </>
        ) }
      </TransformerSettingsLayout>
    );
};
