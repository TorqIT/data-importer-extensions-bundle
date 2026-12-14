import React from "react";
import { IfNotEmptyTransformerForm } from "./if-not-empty-transformer-form";
import { AbstractModule, container } from "@pimcore/studio-ui-bundle";
import { getTransformerRegistry } from "../../common/consts/registries";

export const IfNotEmptyTransformerModule: AbstractModule = {
    onInit() {
        getTransformerRegistry(container).registerDynamicType({
            id: "ifNotEmpty",
            label: "If Not Empty",
            group: "dataManipulation",
            renderSettings(settings, onChange) {
                return (
                  <IfNotEmptyTransformerForm
                    onChange={ onChange }
                    settings={ settings }
                  />
                );
            },
        });
    },
};
