import React from "react";
import { Input } from "antd";
import { Form, FormKit, Select } from "@pimcore/studio-ui-bundle/components";
import { useConnections } from "./useConnections";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function BulkSqlLoaderSettings(): React.JSX.Element {
    const { t } = useTranslation();
    const { connections, isLoading } = useConnections();

    return (
      <FormKit.Panel>
        <Form.Item
          label={ t("data-importer-extensions.loader.bulk-sql.connection") }
          name={ ["loaderConfig", "settings", "connection"] }
          required
          rules={ [{ required: true, message: t("data-importer-extensions.loader.bulk-sql.connection.required") }] }
        >
          <Select
            loading={ isLoading }
            options={ connections }
          />
        </Form.Item>
        <Form.Item
          extra="e.g. a, b, c"
          label={ t("data-importer-extensions.loader.bulk-sql.select") }
          name={ ["loaderConfig", "settings", "select"] }
          required
          rules={ [{ required: true, message: t("data-importer-extensions.loader.bulk-sql.select.required") }] }
        >
          <Input.TextArea autoSize={ { minRows: 3, maxRows: 10 } } />
        </Form.Item>
        <Form.Item
          extra={ t("data-importer-extensions.loader.bulk-sql.from.help") }
          label={ t("data-importer-extensions.loader.bulk-sql.from") }
          name={ ["loaderConfig", "settings", "from"] }
          required
          rules={ [{ required: true, message: t("data-importer-extensions.loader.bulk-sql.from.required") }] }
        >
          <Input.TextArea autoSize={ { minRows: 3, maxRows: 10 } } />
        </Form.Item>
        <Form.Item
          extra={ t("data-importer-extensions.loader.bulk-sql.where.help") }
          label={ t("data-importer-extensions.loader.bulk-sql.where") }
          name={ ["loaderConfig", "settings", "where"] }
        >
          <Input.TextArea autoSize={ { minRows: 3, maxRows: 10 } } />
        </Form.Item>
        <Form.Item
          extra={ t("data-importer-extensions.loader.bulk-sql.group-by.help") }
          label={ t("data-importer-extensions.loader.bulk-sql.group-by") }
          name={ ["loaderConfig", "settings", "groupBy"] }
        >
          <Input.TextArea autoSize={ { minRows: 3, maxRows: 10 } } />
        </Form.Item>
        <Form.Item
          label={ t("data-importer-extensions.loader.bulk-sql.limit") }
          name={ ["loaderConfig", "settings", "limit"] }
        >
          <Input style={ { width: 120 } } />
        </Form.Item>
      </FormKit.Panel>
    );
}
