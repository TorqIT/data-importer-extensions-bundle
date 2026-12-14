import React from "react";
import { Input } from "antd";
import { Form, FormKit } from "@pimcore/studio-ui-bundle/components";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

export function XmlSchemaBasedPreviewInterpreterSettings(): React.JSX.Element {
    const { t } = useTranslation();
    return (
      <FormKit.Panel>
        <Form.Item
          label={ t("data-importer-extensions.interpreter.xml-schema-based-preview.xpath") }
          name={ ["interpreterConfig", "settings", "xpath"] }
        >
          <Input.TextArea autoSize={ { minRows: 2, maxRows: 6 } } />
        </Form.Item>
        <Form.Item
          label={ t("data-importer-extensions.interpreter.xml-schema-based-preview.schema") }
          name={ ["interpreterConfig", "settings", "schema"] }
        >
          <Input.TextArea autoSize={ { minRows: 4, maxRows: 12 } } />
        </Form.Item>
      </FormKit.Panel>
    );
}
