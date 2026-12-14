import React from "react";
import { AbstractModule, container } from "@pimcore/studio-ui-bundle";
import { getResolverRegistry } from "../../../common/consts/registries";
import { LOCATION_GROUPS } from "../../../common/consts/resolver-settings-paths";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";
import { FindParentWithAdvancedFallbackResolverSettings } from "./find-parent-with-advanced-fallback-resolver-settings";

export const FindParentWithAdvancedFallbackResolverModule: AbstractModule = {
    onInit() {
        LOCATION_GROUPS.forEach((group) => {
            getResolverRegistry(container).registerDynamicType({
                id: `${group}.findParentWithAdvancedFallback`,
                type: "findParentWithAdvancedFallback",
                label: "data-importer-extensions.resolver.location-strategy.findParentWithAdvancedFallback",
                group,
                renderSettings(props: DynamicTypeResolverRenderProps) {
                    return (
                      <FindParentWithAdvancedFallbackResolverSettings
                        { ...props }
                        group={ group }
                      />
                    );
                },
            });
        });
    },
};
