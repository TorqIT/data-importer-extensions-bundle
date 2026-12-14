import { useEffect, useState } from "react";

interface BackendClassAttribute {
    key?: string;
    name?: string;
    title?: string;
    localized?: boolean;
}

export interface ClassAttribute {
    value: string;
    label: string;
    localized: boolean;
}

export function useClassAttributes(classId: string | undefined) {
    const [attributes, setAttributes] = useState<ClassAttribute[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!classId) {
            setAttributes([]);
            return;
        }

        const controller = new AbortController();
        setIsLoading(true);

        fetch(
            `/pimcore-studio/api/bundle/data-importer/data-type/class-attributes?classId=${encodeURIComponent(classId)}&systemRead=true`,
            { method: "GET", signal: controller.signal },
        )
            .then(async (res) => await res.json())
            .then((data: { attributes?: BackendClassAttribute[] }) => {
                setAttributes(
                    (data.attributes ?? [])
                        .map((attribute) => ({
                            value: attribute.key ?? attribute.name ?? "",
                            label: attribute.title ?? attribute.name ?? attribute.key ?? "",
                            localized: attribute.localized ?? false,
                        }))
                        .filter((attribute) => attribute.value !== ""),
                );
                setIsLoading(false);
            })
            .catch((_e) => {
                if (!controller.signal.aborted) {
                    console.error("Unable to fetch class attributes.");
                    setIsLoading(false);
                }
            });

        return () => {
            controller.abort();
        };
    }, [classId]);

    return { attributes, isLoading };
}
