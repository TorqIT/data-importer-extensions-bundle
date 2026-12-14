import React from "react";
import { AsHtmlListTransformerForm } from "./as-html-list-transformer-form";
import { AbstractModule, container } from "@pimcore/studio-ui-bundle";
import { getTransformerRegistry } from "../../common/consts/registries";

export const AsHtmlListTransformerModule: AbstractModule = {
    onInit() {
        getTransformerRegistry(container).registerDynamicType({
            id: "asHtmlList",
            label: "As HTML List",
            group: "dataManipulation",
            renderSettings(settings, onChange) {
                return (
                  <AsHtmlListTransformerForm
                    onChange={ onChange }
                    settings={ settings }
                  />
                );
            },
        });
    },
};
