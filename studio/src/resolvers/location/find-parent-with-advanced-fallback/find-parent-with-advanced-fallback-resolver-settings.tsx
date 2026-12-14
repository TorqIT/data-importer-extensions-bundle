import React from "react";
import { Form, FormKit, Input, Select, Switch } from "@pimcore/studio-ui-bundle/components";
import { type LocationGroup, locationSettingsPath } from "../../../common/consts/resolver-settings-paths";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";
import { useClassAttributes } from "./useClassAttributes";

const FIND_STRATEGY_OPTIONS = [
    { value: "id", label: "ID" },
    { value: "path", label: "Path" },
    { value: "attribute", label: "Attribute" },
];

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
    const path = locationSettingsPath(group);
    const findStrategy = Form.useWatch([...path, "findStrategy"]) as string | undefined;
    const attributeClassId = Form.useWatch([...path, "attributeDataObjectClassId"]) as string | undefined;
    const attributeName = Form.useWatch([...path, "attributeName"]) as string | undefined;
    const { attributes, isLoading } = useClassAttributes(findStrategy === "attribute" ? attributeClassId : undefined);
    const attributeIsLocalized = attributes.find((attribute) => attribute.value === attributeName)?.localized ?? false;

    return (
      <FormKit.Panel>
        <Form.Item
          label="Find Strategy"
          name={ [...path, "findStrategy"] }
        >
          <Select
            filterOption={ filterByLabel }
            options={ FIND_STRATEGY_OPTIONS }
            showSearch
          />
        </Form.Item>
        { findStrategy === "attribute" && (
          <>
            <Form.Item
              label="Attribute Class"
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
              label="Attribute Name"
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
                label="Attribute Language"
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
          label="Data Source Index"
          name={ [...path, "dataSourceIndex"] }
        >
          <Select
            filterOption={ filterByLabel }
            options={ columnHeaderOptions }
            showSearch
          />
        </Form.Item>
        <Form.Item
          extra="Folder used when the parent is not found. Dynamic path expression built from input data; a slash inside a value starts a new folder level."
          label="Advanced Fallback Parent"
          name={ [...path, "advancedFallbackParent"] }
          required
          rules={ [{ required: true, message: "Advanced fallback parent is required." }] }
        >
          <Input />
        </Form.Item>
        <Form.Item
          extra="Used if the advanced fallback parent cannot be resolved"
          label="Fallback Path"
          name={ [...path, "fallbackPath"] }
        >
          <Input />
        </Form.Item>
        <Form.Item
          name={ [...path, "asVariant"] }
          valuePropName="checked"
        >
          <Switch
            labelRight="Create as variant"
            size="small"
          />
        </Form.Item>
      </FormKit.Panel>
    );
}
