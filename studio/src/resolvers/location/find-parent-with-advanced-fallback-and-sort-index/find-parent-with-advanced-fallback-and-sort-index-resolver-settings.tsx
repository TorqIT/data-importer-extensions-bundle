import React from "react";
import { Form, FormKit, Select } from "@pimcore/studio-ui-bundle/components";
import { type LocationGroup, locationSettingsPath } from "../../../common/consts/resolver-settings-paths";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";
import { FindParentWithAdvancedFallbackResolverSettings } from "../find-parent-with-advanced-fallback/find-parent-with-advanced-fallback-resolver-settings";

function filterByLabel(input: string, option?: { label?: unknown }): boolean {
    return String(option?.label ?? "")
        .toLowerCase()
        .includes(input.toLowerCase());
}

interface FindParentWithAdvancedFallbackAndSortIndexResolverSettingsProps extends DynamicTypeResolverRenderProps {
    group: LocationGroup;
}

export function FindParentWithAdvancedFallbackAndSortIndexResolverSettings(
    props: FindParentWithAdvancedFallbackAndSortIndexResolverSettingsProps,
): React.JSX.Element {
    return (
      <>
        <FindParentWithAdvancedFallbackResolverSettings { ...props } />
        <FormKit.Panel>
          <Form.Item
            extra="Column holding the element's position among its siblings. Leave empty to keep the parent's own ordering."
            label="Sort Index Data Source Index"
            name={ [...locationSettingsPath(props.group), "sortIndexDataSourceIndex"] }
          >
            <Select
              allowClear
              filterOption={ filterByLabel }
              options={ props.columnHeaderOptions }
              showSearch
            />
          </Form.Item>
        </FormKit.Panel>
      </>
    );
}
