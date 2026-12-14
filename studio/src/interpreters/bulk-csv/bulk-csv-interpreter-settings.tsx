import React from "react";
import { Input } from "antd";
import { Form, FormKit, Switch } from "@pimcore/studio-ui-bundle/components";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function BulkCsvInterpreterSettings(): React.JSX.Element {
    const { t } = useTranslation();
    return (
      <FormKit.Panel>
        <Form.Item
          name={ ["interpreterConfig", "settings", "skipFirstRow"] }
          valuePropName="checked"
        >
          <Switch
            labelRight={ t("data-importer-extensions.interpreter.bulk-csv.skip-first-row") }
            size="small"
          />
        </Form.Item>
        <Form.Item
          name={ ["interpreterConfig", "settings", "saveHeaderName"] }
          valuePropName="checked"
        >
          <Switch
            labelRight={ t("data-importer-extensions.interpreter.bulk-csv.save-header-name") }
            size="small"
          />
        </Form.Item>
        <Form.Item
          label={ t("data-importer-extensions.interpreter.bulk-csv.delimiter") }
          name={ ["interpreterConfig", "settings", "delimiter"] }
        >
          <Input
            placeholder=","
            style={ { width: 80 } }
          />
        </Form.Item>
        <Form.Item
          label={ t("data-importer-extensions.interpreter.bulk-csv.enclosure") }
          name={ ["interpreterConfig", "settings", "enclosure"] }
        >
          <Input
            placeholder={ '"' }
            style={ { width: 80 } }
          />
        </Form.Item>
        <Form.Item
          label={ t("data-importer-extensions.interpreter.bulk-csv.escape") }
          name={ ["interpreterConfig", "settings", "escape"] }
        >
          <Input
            placeholder="\\"
            style={ { width: 80 } }
          />
        </Form.Item>
      </FormKit.Panel>
    );
}
