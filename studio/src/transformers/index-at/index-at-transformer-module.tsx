import React from "react";
import { IndexAtTransformerForm } from "./index-at-transformer-form";
import { AbstractModule, container } from "@pimcore/studio-ui-bundle";
import { getTransformerRegistry } from "../../common/consts/registries";

export const IndexAtTransformerModule: AbstractModule = {
    onInit() {
        getTransformerRegistry(container).registerDynamicType({
            id: "indexAt",
            label: "Index At",
            group: "dataManipulation",
            renderSettings(settings, onChange) {
                return (
                  <IndexAtTransformerForm
                    onChange={ onChange }
                    settings={ settings }
                  />
                );
            },
        });
    },
};
