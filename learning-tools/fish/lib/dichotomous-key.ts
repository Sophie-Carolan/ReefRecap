export type KeyChoice = { text: string; target: string };
export type KeyStep = { id: number; choices: [KeyChoice, KeyChoice] };

const c = (text: string, target: string): KeyChoice => ({ text, target });
const s = (id: number, a: KeyChoice, b: KeyChoice): KeyStep => ({ id, choices: [a, b] });
const step = (number: number) => `step:${number}`;
const group = (number: number) => `group:${number}`;
const fish = (scientific: string) => `fish:${scientific}`;

export const groupTitles: Record<number, string> = {
  1: "Disks and ovals / colourful",
  2: "Silvery / streamlined",
  3: "Sloping heads / tapered bodies",
  4: "Small ovals",
  5: "Heavy bodies / large mouths",
  6: "Pectoral-fin swimmers / obvious scales",
  7: "Reddish fish / big eyes",
  8: "Bottom-dwellers / odd shapes",
  9: "Odd-shaped swimmers",
  10: "Eels / rays",
};

export const masterKey: KeyStep[] = [
  s(1, c("Body eel-like or flattened into a broad ray-like disc", group(10)), c("Body not eel-like and not a ray-like disc", step(2))),
  s(2, c("Body flattened against the bottom, or dominated by long spines and fan-like fins", group(8)), c("Body not as above", step(3))),
  s(3, c("Body very elongate, angular, inflated, spiny or otherwise conspicuously unusual", group(9)), c("Body a more conventional reef-fish shape", step(4))),
  s(4, c("Body reddish with very large eyes", group(7)), c("Body not reddish with very large eyes", step(5))),
  s(5, c("Body heavy and robust with a large mouth", group(5)), c("Body not a heavy, large-mouthed grouper shape", step(6))),
  s(6, c("Beak, obvious large scales, long hog-like snout or wrasse-like swim pattern", group(6)), c("None of these features", step(7))),
  s(7, c("Small, compact oval body", group(4)), c("Body larger or more elongate", step(8))),
  s(8, c("Deep disc-like or oval body with tiny mouth, trailing fins or caudal scalpel", group(1)), c("Body not as above", step(9))),
  s(9, c("Silvery streamlined swimmer, deeply forked tail, or very long barracuda profile", group(2)), c("Sloping head and tapered grunt or snapper profile", group(3))),
];

export const groupKeys: Record<number, KeyStep[]> = {
  1: [
    s(1, c("Tiny pointed mouth and dark eye band", step(2)), c("No tiny pointed mouth and eye band", step(4))),
    s(2, c("Three strong black vertical bars cross a white body", fish("Chaetodon striatus")), c("No three broad black body bars", step(3))),
    s(3, c("Large false eyespot near the tail", fish("Chaetodon capistratus")), c("White to silvery body, yellow fins and a small black dorsal spot", fish("Chaetodon ocellatus"))),
    s(4, c("Trailing dorsal and anal fins; no caudal scalpel", step(5)), c("Blade-like scalpel on the caudal peduncle", step(7))),
    s(5, c("Blue and yellow adult with a blue-ringed crown on the forehead", fish("Holacanthus ciliaris")), c("Adult mainly grey or dark", step(6))),
    s(6, c("Large grey adult; juvenile black with bright curved bands", fish("Pomacanthus arcuatus")), c("Dark adult with yellow-edged scales; juvenile black with yellow bands", fish("Pomacanthus paru"))),
    s(7, c("Juvenile bright yellow and adult blue", fish("Acanthurus coeruleus")), c("Adult not showing the blue tang colour sequence", step(8))),
    s(8, c("Several dark vertical bars on the body", fish("Acanthurus chirurgus")), c("No strong dark vertical bars; grey or olive body with a pale marking at the tail base", fish("Acanthurus tractus"))),
  ],
  2: [
    s(1, c("Very long torpedo body with pointed head, obvious jaws and dark side blotches", fish("Sphyraena barracuda")), c("Deep silvery jack body with a strongly forked tail", step(2))),
    s(2, c("Eye very large; fish often schools", fish("Caranx latus")), c("Dark stripe along upper back; caudal peduncle narrow", fish("Caranx ruber"))),
  ],
  3: [
    s(1, c("Deepish body with conspicuously thick lips", step(2)), c("More streamlined snapper profile", step(4))),
    s(2, c("Grey or silvery body with many fine yellow-gold horizontal stripes", fish("Haemulon carbonarium")), c("Body yellow or strongly yellow-striped", step(3))),
    s(3, c("Obvious blue horizontal stripes and darker dorsal and caudal fins", fish("Haemulon sciurus")), c("Yellow stripes, all fins yellow, and diagonal lines through mid-body", fish("Haemulon flavolineatum"))),
    s(4, c("Bright yellow horizontal stripe and deeply forked yellow tail", fish("Ocyurus chrysurus")), c("No bright yellow stripe running into a deeply forked yellow tail", step(5))),
    s(5, c("Reddish or mahogany fin margins; juvenile may show a dark side spot", fish("Lutjanus mahogoni")), c("Yellow fins and yellowish body; faint vertical bars may be visible", fish("Lutjanus apodus"))),
  ],
  4: [
    s(1, c("Brilliant blue body with a deeply forked tail and relatively shallow body", fish("Chromis cyanea")), c("Tail not deeply forked in this way", step(2))),
    s(2, c("Five strong black vertical bars on a pale yellowish body", fish("Abudefduf saxatilis")), c("No five strong vertical bars", step(3))),
    s(3, c("Adult dark with yellow tail; juvenile dark blue with bright blue spots", fish("Microspathodon chrysurus")), c("Not this adult and juvenile combination", step(4))),
    s(4, c("Clear dark and light two-tone body pattern", fish("Stegastes partitus")), c("No clear two-tone division", step(5))),
    s(5, c("Adult uniformly dark or dusky and often defending an algal patch", fish("Stegastes adustus")), c("Adult brown or olive, or juvenile blue and yellow", step(6))),
    s(6, c("Brown or olive adult; dark spot often visible near pectoral base", fish("Stegastes variabilis")), c("Juvenile brighter blue and yellow; adult more subdued without cocoa pattern", fish("Stegastes leucostictus"))),
  ],
  5: [
    s(1, c("Strong dark vertical bars dominate the body", step(2)), c("Spots dominate the body", step(3))),
    s(2, c("Robust body with broad bars and a dark saddle at the base of the tail", fish("Epinephelus striatus")), c("More elongate body with strong bars but no diagnostic Nassau tail saddle", fish("Mycteroperca tigris"))),
    s(3, c("Tiny blue spots; overall colour may be red, yellow or bicoloured", fish("Cephalopholis fulva")), c("Spots reddish rather than blue", step(4))),
    s(4, c("Reddish spots cover body and fins, with dark spots along dorsal-fin base", fish("Cephalopholis cruentata")), c("Red spots mainly on body; fins cleaner with dark dorsal and caudal margins", fish("Epinephelus guttatus"))),
  ],
  6: [
    s(1, c("Fused parrot-like beak and obvious large scales", step(2)), c("No parrot-like beak", step(8))),
    s(2, c("Scarus profile; terminal phase blue-green or initial phase strongly striped", step(3)), c("Sparisoma profile; robust body with phase-specific red, orange, yellow or green markings", step(5))),
    s(3, c("Terminal phase with distinctive blue facial lines around the mouth", fish("Scarus vetula")), c("No distinctive queen facial lines", step(4))),
    s(4, c("Terminal phase with mask-like facial markings; juvenile or initial phase strongly striped", fish("Scarus taeniopterus")), c("Strongly striped juvenile or initial phase; no princess mask in terminal phase", fish("Scarus iseri"))),
    s(5, c("Terminal phase green with a distinctive yellow blotch near the pectoral region", fish("Sparisoma viride")), c("No diagnostic stoplight blotch", step(6))),
    s(6, c("Initial phase with conspicuous reddish tail", fish("Sparisoma chrysopterum")), c("Red distributed elsewhere, not mainly as a conspicuous red tail", step(7))),
    s(7, c("Reddish fins prominent on a robust body", fish("Sparisoma rubripinne")), c("Smaller fish with reddish facial and body markings", fish("Sparisoma aurofrenatum"))),
    s(8, c("Long pig-like snout and tall first dorsal spines", fish("Lachnolaimus maximus")), c("No long pig-like snout", step(9))),
    s(9, c("Yellow lower body with purple or red upper body; deeper than most wrasses", fish("Bodianus rufus")), c("More typical elongate wrasse silhouette", step(10))),
    s(10, c("Terminal phase with bright blue head and two dark vertical bars", fish("Thalassoma bifasciatum")), c("No bright blue head with two bars", step(11))),
    s(11, c("Terminal phase with yellow head or forebody and a dark mid-body bar", fish("Halichoeres garnoti")), c("No yellow head and mid-body bar", step(12))),
    s(12, c("Longitudinal dark stripe useful in juveniles; adults become multicoloured", fish("Halichoeres bivittatus")), c("Robust blue-green adult with radiating pink and blue facial lines", fish("Halichoeres radiatus"))),
  ],
  7: [
    s(1, c("More elongate red body with pale horizontal stripes and a spiny dorsal fin", fish("Holocentrus adscensionis")), c("Deeper red body with enormous eyes and a dark bar behind the gill or eye", fish("Myripristis jacobus"))),
  ],
  8: [
    s(1, c("Flat asymmetric body with both eyes on the upper side and blue ring-like spots", fish("Bothus lunatus")), c("Upright body dominated by venomous dorsal spines and fan-like pectoral fins", fish("Pterois sp."))),
  ],
  9: [
    s(1, c("Body extremely long and slender", step(2)), c("Body not extremely long and slender", step(3))),
    s(2, c("Tubular snout; often hovers vertically", fish("Aulostomus maculatus")), c("Conventional fish head; long dorsal and anal fins; hovers over sand or rubble", fish("Malacanthus plumieri"))),
    s(3, c("Pair of chin barbels present", step(4)), c("No chin barbels", step(5))),
    s(4, c("Yellow stripe and yellow tail", fish("Mulloidichthys martinicus")), c("Dark spots or blotches; colour variable", fish("Pseudupeneus maculatus"))),
    s(5, c("Rounded body with obvious long spines; can inflate", fish("Diodon hystrix")), c("Body not rounded with long inflatable spines", step(6))),
    s(6, c("Black-and-white pattern with elongated dorsal fin; adults spotted posteriorly", fish("Equetus punctatus")), c("Strong first dorsal spine present", step(7))),
    s(7, c("Chunky angular triggerfish body", step(8)), c("Finer compressed filefish body", step(9))),
    s(8, c("Blue facial lines and long fin extensions", fish("Balistes vetula")), c("Dark body with bright lines at dorsal and anal fin bases", fish("Melichthys niger"))),
    s(9, c("White-spotted or orange phase; large first dorsal spine", fish("Cantherhines macrocerus")), c("Longitudinal pale and dark pattern; orange spots may be faint", fish("Cantherhines pullus"))),
  ],
  10: [
    s(1, c("Long eel-like body, no pectoral fins, pale body densely covered with dark spots", fish("Gymnothorax moringa")), c("Flattened diamond-shaped disc with a long whip-like tail", fish("Hypanus americanus"))),
  ],
};
