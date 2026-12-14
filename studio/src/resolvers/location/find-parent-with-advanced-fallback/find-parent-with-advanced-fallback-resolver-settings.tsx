import React from "react";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";
import { Form, FormKit, Input, Select, Switch } from "@pimcore/studio-ui-bundle/components";
import { type LocationGroup, locationSettingsPath } from "../../../common/consts/resolver-settings-paths";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";
import { useClassAttributes } from "../../../common/hooks/useClassAttributes";

function filterByLabel(input: string, option?: { label?: unknown }): boolean {
    return String(option?.label ?? "")
        .toLowerCase()
        .includes(input.toLowerCase());
}

interface FindParentWithAdvancedFallbackResolverSettingsProps extends DynamicTypeResolverRenderProps {
    group: LocationGroup;
}

export function FindParentWithAdvancedFallbackResolverSettings({
    group,
    columnHeaderOptions,
    classOptions,
    isLoadingClasses,
    languageOptions = [],
}: FindParentWithAdvancedFallbackResolverSettingsProps): React.JSX.Element {
    const { t } = useTranslation();
    const findStrategyOptions = [
        { value: "id", label: t("data-importer-extensions.resolver.location-strategy.find-strategy.id") },
        { value: "path", label: t("data-importer-extensions.resolver.location-strategy.find-strategy.path") },
        { value: "attribute", label: t("data-importer-extensions.resolver.location-strategy.find-strategy.attribute") },
    ];
    const path = locationSettingsPath(group);
    const findStrategy = Form.useWatch([...path, "findStrategy"]) as string | undefined;
    const attributeClassId = Form.useWatch([...path, "attributeDataObjectClassId"]) as string | undefined;
    const attributeName = Form.useWatch([...path, "attributeName"]) as string | undefined;
    const { attributes, isLoading } = useClassAttributes(findStrategy === "attribute" ? attributeClassId : undefined);
    const attributeIsLocalized = attributes.find((attribute) => attribute.value === attributeName)?.localized ?? false;

    return (
      <FormKit.Panel>
        <Form.Item
          label={ t("data-importer-extensions.resolver.location-strategy.find-strategy") }
          name={ [...path, "findStrategy"] }
        >
          <Select
            filterOption={ filterByLabel }
            options={ findStrategyOptions }
            showSearch
          />
        </Form.Item>
        { findStrategy === "attribute" && (
          <>
            <Form.Item
              label={ t("data-importer-extensions.resolver.location-strategy.attribute-class") }
              name={ [...path, "attributeDataObjectClassId"] }
            >
              <Select
                filterOption={ filterByLabel }
                loading={ isLoadingClasses }
                options={ classOptions ?? [] }
                showSearch
              />
            </Form.Item>
            <Form.Item
              label={ t("data-importer-extensions.resolver.location-strategy.attribute-name") }
              name={ [...path, "attributeName"] }
            >
              <Select
                filterOption={ filterByLabel }
                loading={ isLoading }
                options={ attributes }
                showSearch
              />
            </Form.Item>
            { attributeIsLocalized && (
              <Form.Item
                label={ t("data-importer-extensions.resolver.location-strategy.attribute-language") }
                name={ [...path, "attributeLanguage"] }
              >
                <Select
                  filterOption={ filterByLabel }
                  options={ languageOptions }
                  showSearch
                />
              </Form.Item>
            ) }
          </>
        ) }
        <Form.Item
          label={ t("data-importer-extensions.resolver.location-strategy.data-source-index") }
          name={ [...path, "dataSourceIndex"] }
        >
          <Select
            filterOption={ filterByLabel }
            options={ columnHeaderOptions }
            showSearch
          />
        </Form.Item>
        <Form.Item
          extra={ t("data-importer-extensions.resolver.location-strategy.advanced-fallback-parent.help") }
          label={ t("data-importer-extensions.resolver.location-strategy.advanced-fallback-parent") }
          name={ [...path, "advancedFallbackParent"] }
          required
          rules={ [{ required: true, message: t("data-importer-extensions.resolver.location-strategy.advanced-fallback-parent.required") }] }
        >
          <Input />
        </Form.Item>
        <Form.Item
          extra={ t("data-importer-extensions.resolver.location-strategy.fallback-path.advanced-fallback-help") }
          label={ t("data-importer-extensions.resolver.location-strategy.fallback-path") }
          name={ [...path, "fallbackPath"] }
        >
          <Input />
        </Form.Item>
        <Form.Item
          name={ [...path, "asVariant"] }
          valuePropName="checked"
        >
          <Switch
            labelRight={ t("data-importer-extensions.resolver.location-strategy.as-variant") }
            size="small"
          />
        </Form.Item>
      </FormKit.Panel>
    );
}
