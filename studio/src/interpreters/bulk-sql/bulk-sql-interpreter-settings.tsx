import React from "react";
import { Alert } from "antd";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function BulkSqlInterpreterSettings(): React.JSX.Element {
    const { t } = useTranslation();

    return (
      <Alert
        message={ t("data-importer-extensions.interpreter.bulk-sql.uses-loader-query") }
        type="info"
      />
    );
}
