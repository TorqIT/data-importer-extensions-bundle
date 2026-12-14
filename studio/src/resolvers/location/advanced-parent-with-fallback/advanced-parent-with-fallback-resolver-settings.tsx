import React from "react";
import { Input } from "antd";
import { Form, FormKit } from "@pimcore/studio-ui-bundle/components";
import { type LocationGroup, locationSettingsPath } from "../../../common/consts/resolver-settings-paths";
import { type DynamicTypeResolverRenderProps } from "../../../common/types/DynamicTypeResolverRegistry";

interface AdvancedParentWithFallbackResolverSettingsProps extends DynamicTypeResolverRenderProps {
    group: LocationGroup;
}

export function AdvancedParentWithFallbackResolverSettings({ group }: AdvancedParentWithFallbackResolverSettingsProps): React.JSX.Element {
    const path = locationSettingsPath(group);

    return (
      <FormKit.Panel>
        <Form.Item
          extra="Dynamic path expression built from input data"
          label="Advanced Parent Path"
          name={ [...path, "advancedParent"] }
          required
          rules={ [{ required: true, message: "Advanced parent path is required." }] }
        >
          <Input />
        </Form.Item>
        <Form.Item
          extra="Used if the parent path cannot be built or resolved. Created if it does not exist."
          label="Fallback Path"
          name={ [...path, "fallbackPath"] }
        >
          <Input />
        </Form.Item>
      </FormKit.Panel>
    );
}
