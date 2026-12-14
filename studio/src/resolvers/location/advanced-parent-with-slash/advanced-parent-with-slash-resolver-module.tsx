import React from "react";
import { AbstractModule, container } from "@pimcore/studio-ui-bundle";
import { getResolverRegistry } from "../../../common/consts/registries";
import { LOCATION_GROUPS } from "../../../common/consts/resolver-settings-paths";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";
import { AdvancedParentWithSlashResolverSettings } from "./advanced-parent-with-slash-resolver-settings";

export const AdvancedParentWithSlashResolverModule: AbstractModule = {
    onInit() {
        LOCATION_GROUPS.forEach((group) => {
            getResolverRegistry(container).registerDynamicType({
                id: `${group}.advancedParentWithSlash`,
                type: "advancedParentWithSlash",
                label: "data-importer-extensions.resolver.location-strategy.advancedParentWithSlash",
                group,
                renderSettings(props: DynamicTypeResolverRenderProps) {
                    return (
                      <AdvancedParentWithSlashResolverSettings
                        { ...props }
                        group={ group }
                      />
                    );
                },
            });
        });
    },
};
