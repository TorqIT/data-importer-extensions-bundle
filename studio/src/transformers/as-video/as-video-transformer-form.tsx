import React from "react";
import { Form, Select } from "@pimcore/studio-ui-bundle/components";
import { TransformerSettingsLayout } from "../../common/components/transformer-settings-layout";
import { useTranslation } from "@pimcore/studio-ui-bundle/app";

const VIDEO_TYPES = [
    { value: "youtube", label: "YouTube" },
    { value: "vimeo", label: "Vimeo" },
    { value: "dailymotion", label: "Dailymotion" },
    { value: "url", label: "URL" },
];

interface AsVideoTransformerConfig {
    videoType?: string;
}

interface AsVideoTransformerFormProps {
    settings: AsVideoTransformerConfig;
    onChange: (settings: AsVideoTransformerConfig) => void;
}

export const AsVideoTransformerForm = ({ settings, onChange }: AsVideoTransformerFormProps): React.JSX.Element => {
    const { t } = useTranslation();

    return (
      <TransformerSettingsLayout>
        <Form.Item label={ t("data-importer-extensions.transformer.as-video.video-type") }>
          <Select
            onChange={ (v) => {
                    onChange({ ...settings, videoType: v });
                } }
            options={ VIDEO_TYPES }
            value={ settings.videoType ?? "youtube" }
          />
        </Form.Item>
      </TransformerSettingsLayout>
    );
};
