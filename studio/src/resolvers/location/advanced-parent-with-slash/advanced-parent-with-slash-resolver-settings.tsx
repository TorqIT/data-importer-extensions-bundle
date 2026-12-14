import React from "react";
import { Input } from "antd";
import { Form, FormKit } from "@pimcore/studio-ui-bundle/components";
import { type LocationGroup, locationSettingsPath } from "../../../common/consts/resolver-settings-paths";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";

interface AdvancedParentWithSlashResolverSettingsProps extends DynamicTypeResolverRenderProps {
    group: LocationGroup;
}

export function AdvancedParentWithSlashResolverSettings({ group }: AdvancedParentWithSlashResolverSettingsProps): React.JSX.Element {
    const path = locationSettingsPath(group);

    return (
      <FormKit.Panel>
        <Form.Item
          extra="Dynamic path expression built from input data. A slash inside a value starts a new folder level."
          label="Advanced Parent Path"
          name={ [...path, "advancedParent"] }
          required
          rules={ [{ required: true, message: "Advanced parent path is required." }] }
        >
          <Input />
        </Form.Item>
        <Form.Item
          extra="Used if the computed parent path cannot be resolved"
          label="Fallback Path"
          name={ [...path, "fallbackPath"] }
        >
          <Input />
        </Form.Item>
      </FormKit.Panel>
    );
}
