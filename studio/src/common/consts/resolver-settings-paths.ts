export type LocationGroup = "createLocation" | "updateLocation";

export const LOCATION_GROUPS: LocationGroup[] = ["createLocation", "updateLocation"];

const LOCATION_STRATEGY_KEYS: Record<LocationGroup, string> = {
    createLocation: "createLocationStrategy",
    updateLocation: "locationUpdateStrategy",
};

export const LOADING_SETTINGS_PATH = ["resolverConfig", "loadingStrategy", "settings"];

export function locationSettingsPath(group: LocationGroup): string[] {
    return ["resolverConfig", LOCATION_STRATEGY_KEYS[group], "settings"];
}
