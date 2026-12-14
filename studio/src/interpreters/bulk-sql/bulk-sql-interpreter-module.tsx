import React from "react";
import { AbstractModule, container } from "@pimcore/studio-ui-bundle";
import { getInterpreterRegistry } from "../../common/consts/registries";
import { BulkSqlInterpreterSettings } from "./bulk-sql-interpreter-settings";

export const BulkSqlInterpreterModule: AbstractModule = {
    onInit() {
        getInterpreterRegistry(container).registerDynamicType({
            id: "bulkSql",
            label: "data-importer-extensions.interpreter.bulkSql",
            renderSettings() {
                return <BulkSqlInterpreterSettings />;
            },
        });
    },
};
