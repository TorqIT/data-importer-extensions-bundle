import React from "react";
import { Input } from "antd";
import { Form, FormKit, Switch } from "@pimcore/studio-ui-bundle/components";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function AdvancedXlsxInterpreterSettings(): React.JSX.Element {
    const { t } = useTranslation();
    return (
      <FormKit.Panel>
        <Form.Item
          label={ t("data-importer-extensions.interpreter.advanced-xlsx.sheet-name") }
          name={ ["interpreterConfig", "settings", "sheetName"] }
        >
          <Input placeholder="Sheet1" />
        </Form.Item>
        <Form.Item
          label={ t("data-importer-extensions.interpreter.advanced-xlsx.header-row") }
          name={ ["interpreterConfig", "settings", "headerRow"] }
        >
          <Input style={ { width: 120 } } />
        </Form.Item>
        <Form.Item
          name={ ["interpreterConfig", "settings", "saveHeaderName"] }
          valuePropName="checked"
        >
          <Switch
            labelRight={ t("data-importer-extensions.interpreter.advanced-xlsx.save-header-name") }
            size="small"
          />
        </Form.Item>
        <Form.Item
          extra={ t("data-importer-extensions.interpreter.advanced-xlsx.unique-columns.help") }
          label={ t("data-importer-extensions.interpreter.advanced-xlsx.unique-columns") }
          name={ ["interpreterConfig", "settings", "uniqueColumns"] }
        >
          <Input />
        </Form.Item>
        <Form.Item
          extra={ t("data-importer-extensions.interpreter.advanced-xlsx.row-filter.help") }
          label={ t("data-importer-extensions.interpreter.advanced-xlsx.row-filter") }
          name={ ["interpreterConfig", "settings", "rowFilter"] }
        >
          <Input />
        </Form.Item>
      </FormKit.Panel>
    );
}
