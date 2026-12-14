import React from "react";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";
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
    const { t } = useTranslation();

    return (
      <>
        <FindParentWithAdvancedFallbackResolverSettings { ...props } />
        <FormKit.Panel>
          <Form.Item
            extra={ t("data-importer-extensions.resolver.location-strategy.sort-index-data-source-index.help") }
            label={ t("data-importer-extensions.resolver.location-strategy.sort-index-data-source-index") }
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
