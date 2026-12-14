import React from "react";
import { AbstractModule, container } from "@pimcore/studio-ui-bundle";
import { getResolverRegistry } from "../../../common/consts/registries";
import { LOCATION_GROUPS } from "../../../common/consts/resolver-settings-paths";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";
import { AdvancedParentWithFallbackResolverSettings } from "./advanced-parent-with-fallback-resolver-settings";

export const AdvancedParentWithFallbackResolverModule: AbstractModule = {
    onInit() {
        LOCATION_GROUPS.forEach((group) => {
            getResolverRegistry(container).registerDynamicType({
                id: `${group}.advancedParentWithFallback`,
                type: "advancedParentWithFallback",
                label: "data-importer-extensions.resolver.location-strategy.advancedParentWithFallback",
                group,
                renderSettings(props: DynamicTypeResolverRenderProps) {
                    return (
                      <AdvancedParentWithFallbackResolverSettings
                        { ...props }
                        group={ group }
                      />
                    );
                },
            });
        });
    },
};
