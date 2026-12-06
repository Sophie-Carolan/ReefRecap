import rawFish from "./fish-data.json";

export type LifePhase =
  | "Juvenile"
  | "Initial phase (IP)"
  | "Terminal phase (TP)"
  | "Adult"
  | "Orange phase"
  | "White-spotted phase";

export type FishPhoto = {
  src: string;
  source?: "lecture" | "community";
  phase?: LifePhase;
};
export type Fish = {
  id: number;
  family: string;
  common: string;
  scientific: string;
  cue: string;
  group: number;
  groupTitle: string;
  photos: FishPhoto[];
  aliases: string[];
};

const phaseByPhoto: Record<string, LifePhase> = {
  "photos/bluehead-wrasse-1.jpg": "Juvenile",
  "photos/bluehead-wrasse-2.jpg": "Initial phase (IP)",
  "photos/bluehead-wrasse-3.jpg": "Terminal phase (TP)",
  "photos/yellowhead-wrasse-1.jpg": "Juvenile",
  "photos/yellowhead-wrasse-2.jpg": "Initial phase (IP)",
  "photos/yellowhead-wrasse-3.jpg": "Terminal phase (TP)",
  "photos/slippery-dick-1.jpg": "Juvenile",
  "photos/slippery-dick-2.jpg": "Initial phase (IP)",
  "photos/slippery-dick-3.jpg": "Terminal phase (TP)",
  "photos/puddingwife-1.jpg": "Terminal phase (TP)",
  "photos/puddingwife-2.jpg": "Juvenile",
  "photos/puddingwife-3.jpg": "Initial phase (IP)",
  "photos/queen-parrotfish-1.jpg": "Initial phase (IP)",
  "photos/queen-parrotfish-2.jpg": "Terminal phase (TP)",
  "photos/princess-parrotfish-1.jpg": "Juvenile",
  "photos/princess-parrotfish-2.jpg": "Terminal phase (TP)",
  "photos/princess-parrotfish-3.jpg": "Initial phase (IP)",
  "photos/striped-parrotfish-1.jpg": "Initial phase (IP)",
  "photos/striped-parrotfish-2.jpg": "Terminal phase (TP)",
  "photos/striped-parrotfish-3.jpg": "Juvenile",
  "photos/stoplight-parrotfish-1.jpg": "Initial phase (IP)",
  "photos/stoplight-parrotfish-2.jpg": "Terminal phase (TP)",
  "photos/stoplight-parrotfish-3.jpg": "Juvenile",
  "photos/redband-parrotfish-1.jpg": "Terminal phase (TP)",
  "photos/redband-parrotfish-2.jpg": "Initial phase (IP)",
  "photos/redtail-parrotfish-1.jpg": "Initial phase (IP)",
  "photos/redtail-parrotfish-2.jpg": "Terminal phase (TP)",
  "photos/redfin-parrotfish-1.jpg": "Initial phase (IP)",
  "photos/redfin-parrotfish-2.jpg": "Terminal phase (TP)",
  "photos/blue-tang-1.jpg": "Adult",
  "photos/blue-tang-2.jpg": "Juvenile",
  "photos/queen-angelfish-1.jpg": "Adult",
  "photos/queen-angelfish-2.jpg": "Juvenile",
  "photos/french-angelfish-1.jpg": "Adult",
  "photos/french-angelfish-2.jpg": "Juvenile",
  "photos/yellowtail-damselfish-1.jpg": "Adult",
  "photos/yellowtail-damselfish-2.jpg": "Juvenile",
  "photos/cocoa-damselfish-1.jpg": "Adult",
  "photos/cocoa-damselfish-2.jpg": "Juvenile",
  "photos/spotted-drum-1.jpg": "Juvenile",
  "photos/spotted-drum-2.jpg": "Adult",
  "photos/whitespotted-filefish-1.jpg": "Orange phase",
  "photos/whitespotted-filefish-2.jpg": "White-spotted phase",
};

export const fish = (rawFish as Fish[]).map((item) => ({
  ...item,
  photos: item.photos.map((photo) => ({
    ...photo,
    source: "lecture" as const,
    phase: phaseByPhoto[photo.src],
  })),
}));
export const fishByScientific = new Map(
  fish.map((item) => [normalizeScientific(item.scientific), item]),
);

export function normalizeScientific(value: string) {
  return value
    .toLowerCase()
    .replace(/\.[^.]+$/, "")
    .replace(/[()]/g, " ")
    .replace(/[_-]+/g, " ")
    .replace(/\s+\d+\s*$/, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function matchScientific(value: string) {
  const normalized = normalizeScientific(value);
  return (
    fishByScientific.get(normalized) ??
    fish.find((item) => normalizeScientific(item.scientific) === normalized)
  );
}
