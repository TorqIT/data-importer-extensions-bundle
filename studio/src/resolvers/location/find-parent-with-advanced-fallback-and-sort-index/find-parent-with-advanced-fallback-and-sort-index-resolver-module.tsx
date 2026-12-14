import React from "react";
import { AbstractModule, container } from "@pimcore/studio-ui-bundle";
import { getResolverRegistry } from "../../../common/consts/registries";
import { LOCATION_GROUPS } from "../../../common/consts/resolver-settings-paths";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";
import { FindParentWithAdvancedFallbackAndSortIndexResolverSettings } from "./find-parent-with-advanced-fallback-and-sort-index-resolver-settings";

export const FindParentWithAdvancedFallbackAndSortIndexResolverModule: AbstractModule = {
    onInit() {
        LOCATION_GROUPS.forEach((group) => {
            getResolverRegistry(container).registerDynamicType({
                id: `${group}.findParentWithAdvancedFallbackAndSortIndex`,
                type: "findParentWithAdvancedFallbackAndSortIndex",
                label: "data-importer-extensions.resolver.location-strategy.findParentWithAdvancedFallbackAndSortIndex",
                group,
                renderSettings(props: DynamicTypeResolverRenderProps) {
                    return (
                      <FindParentWithAdvancedFallbackAndSortIndexResolverSettings
                        { ...props }
                        group={ group }
                      />
                    );
                },
            });
        });
    },
};
