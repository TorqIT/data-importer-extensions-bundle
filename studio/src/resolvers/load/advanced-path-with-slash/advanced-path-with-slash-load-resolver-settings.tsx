import React from "react";
import { Input } from "antd";
import { Form, FormKit } from "@pimcore/studio-ui-bundle/components";
import { LOADING_SETTINGS_PATH } from "../../../common/consts/resolver-settings-paths";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";

export function AdvancedPathWithSlashLoadResolverSettings(_props: DynamicTypeResolverRenderProps): React.JSX.Element {
    return (
      <FormKit.Panel>
        <Form.Item
          extra="Dynamic path expression built from input data. A slash inside a value starts a new folder level."
          label="Advanced Path"
          name={ [...LOADING_SETTINGS_PATH, "advancedPathWithSlash"] }
          required
          rules={ [{ required: true, message: "Advanced path is required." }] }
        >
          <Input />
        </Form.Item>
      </FormKit.Panel>
    );
}
