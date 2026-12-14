import React from "react";
import { AbstractModule, container } from "@pimcore/studio-ui-bundle";
import { getResolverRegistry } from "../../../common/consts/registries";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";
import { AdvancedPathWithSlashLoadResolverSettings } from "./advanced-path-with-slash-load-resolver-settings";

export const AdvancedPathWithSlashLoadResolverModule: AbstractModule = {
    onInit() {
        getResolverRegistry(container).registerDynamicType({
            id: "loading.advancedPathWithSlash",
            type: "advancedPathWithSlash",
            label: "data-importer-extensions.resolver.loading-strategy.advancedPathWithSlash",
            group: "loading",
            renderSettings(props: DynamicTypeResolverRenderProps) {
                return <AdvancedPathWithSlashLoadResolverSettings { ...props } />;
            },
        });
    },
};
