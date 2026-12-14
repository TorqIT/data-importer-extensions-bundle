import { AbstractModule, container } from "@pimcore/studio-ui-bundle";
import { getTransformerRegistry } from "../../common/consts/registries";

export const FilterEmptyTransformerModule: AbstractModule = {
    onInit() {
        getTransformerRegistry(container).registerDynamicType({
            id: "filterEmpty",
            label: "Filter Empty",
            group: "dataManipulation",
            renderSettings() {
                return null;
            },
        });
    },
};
