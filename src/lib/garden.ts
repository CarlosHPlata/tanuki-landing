// Generators for the background garden: 彼岸花 red spider lily and 銀杏 ginkgo.
// Each returns the inner markup of an <svg>; geometry is seeded so every motif differs.

const r = (n: number) => Math.round(n * 10) / 10;

function rng(seed: number) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

type Pt = [number, number];
const rad = (deg: number) => (deg * Math.PI) / 180;
const circle = ([x, y]: Pt, rr: number) =>
    `M${r(x - rr)} ${r(y)} a${rr} ${rr} 0 1 0 ${r(rr * 2)} 0 a${rr} ${rr} 0 1 0 ${r(-rr * 2)} 0Z`;

function bezier(P: Pt[], t: number): Pt {
    const u = 1 - t;
    const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    return [k.reduce((s, c, i) => s + c * P[i][0], 0), k.reduce((s, c, i) => s + c * P[i][1], 0)];
}
const cubic = (P: Pt[]) => `M${r(P[0][0])} ${r(P[0][1])} C${P.slice(1).map(([x, y]) => `${r(x)} ${r(y)}`).join(" ")}`;

// ---------------------------------------------------------------- 彼岸花
// One umbel: pedicels from a centre, each flower six recurved tepals plus long upswept stamens.
function umbel(centre: Pt, scale: number, rand: () => number) {
    const count = 5 + Math.floor(rand() * 2);
    let pedicels = "";
    const flowers: string[] = [];
    for (let i = 0; i < count; i++) {
        const theta = -165 + (150 / (count - 1)) * i + (rand() - 0.5) * 16;
        const dir: Pt = [Math.cos(rad(theta)), Math.sin(rad(theta))];
        const F: Pt = [centre[0] + dir[0] * 26 * scale, centre[1] + dir[1] * 26 * scale];
        pedicels += `M${r(centre[0])} ${r(centre[1])} L${r(F[0])} ${r(F[1])}`;

        // Tepals: a narrow blade that hooks back at the tip, fanned around the flower
        let tepals = "";
        for (const spread of [-80, -48, -16, 16, 48, 80]) {
            const a = rad(theta + spread + (rand() - 0.5) * 10);
            const len = (38 + rand() * 10) * scale;
            const s = len / 40;
            const pts: Pt[] = [[0, 0], [12, -5], [28, -7], [40, -2], [46, 1], [45, 7], [38, 6], [30, 4], [14, 3], [0, 0]].map(
                ([px, py]) => [F[0] + (px * Math.cos(a) - py * Math.sin(a)) * s, F[1] + (px * Math.sin(a) + py * Math.cos(a)) * s],
            );
            const p = pts.map(([x, y]) => `${r(x)} ${r(y)}`);
            tepals += `M${p[0]} C${p[1]} ${p[2]} ${p[3]} C${p[4]} ${p[5]} ${p[6]} C${p[7]} ${p[8]} ${p[9]}Z`;
        }

        // Stamens: the "spider legs", sweeping outward and curling up
        let stamens = "";
        let anthers = "";
        for (let k = 0; k < 6; k++) {
            const phi = rad(theta + (k - 2.5) * 11 + (rand() - 0.5) * 8);
            const L = (70 + rand() * 28) * scale;
            const d: Pt = [Math.cos(phi), Math.sin(phi)];
            const E: Pt = [F[0] + d[0] * L, F[1] + d[1] * L - L * 0.45];
            const C1: Pt = [F[0] + d[0] * L * 0.5, F[1] + d[1] * L * 0.5];
            const C2: Pt = [F[0] + d[0] * L * 0.92, F[1] + d[1] * L * 0.92 - L * 0.15];
            stamens += cubic([F, C1, C2, E]).replace("M", "M");
            anthers += circle(E, 2.6 * scale);
        }
        flowers.push(
            `<g class="lily-flower" data-origin="${r(F[0])} ${r(F[1])}">` +
                `<path class="lily-stamens" d="${stamens}"></path>` +
                `<path class="lily-tepals" d="${tepals}"></path>` +
                `<path class="lily-anthers" d="${anthers}"></path>` +
                `</g>`,
        );
    }
    return `<path class="lily-pedicels" d="${pedicels}"></path>${flowers.join("")}`;
}

export function lily(seed: number) {
    const rand = rng(seed);
    const U1: Pt = [220 + rand() * 40, 190 + rand() * 30];
    const U2: Pt = [320 + rand() * 30, 380 + rand() * 30];
    const stem1 = cubic([[12, 640], [80, 480], [U1[0] - 40, U1[1] + 170], U1]);
    const stem2 = cubic([[0, 610], [120, 570], [U2[0] - 60, U2[1] + 110], U2]);
    return {
        viewBox: "0 0 440 640",
        markup:
            `<g class="motif-root">` +
            `<path class="lily-stem" d="${stem1}"></path>` +
            `<path class="lily-stem" d="${stem2}"></path>` +
            umbel(U1, 1, rand) +
            umbel(U2, 0.78, rand) +
            `</g>`,
    };
}

// ---------------------------------------------------------------- 銀杏
const fan =
    "M0 -22 C-24 -30 -44 -56 -40 -84 C-26 -96 -8 -94 0 -78 C8 -94 26 -96 40 -84 C44 -56 24 -30 0 -22Z";
const veins = [[-36, -80], [-27, -88], [-15, -89], [-5, -82], [5, -82], [15, -89], [27, -88], [36, -80]]
    .map(([x, y]) => `M0 -22 L${x} ${y}`)
    .join("");
const leafMarkup = (tone: string) =>
    `<path class="ginkgo-petiole" d="M0 0 L0 -22"></path>` +
    `<path class="ginkgo-fan ${tone}" d="${fan}"></path>` +
    `<path class="ginkgo-veins" d="${veins}"></path>`;

export function ginkgo(seed: number) {
    const rand = rng(seed);
    const P: Pt[] = [[0, 330], [120, 300 - rand() * 30], [240, 250], [430, 140 + rand() * 30]];
    let leaves = "";
    [0.22, 0.36, 0.5, 0.63, 0.76, 0.88, 1].forEach((t, i) => {
        const [x, y] = bezier(P, t);
        const up = i % 2 === 0;
        const angle = (up ? -18 : 32) + (rand() - 0.5) * 40 + (t > 0.95 ? 60 : 0);
        const s = 0.75 + rand() * 0.4;
        leaves +=
            `<g transform="translate(${r(x)} ${r(y)}) rotate(${r(angle)}) scale(${r(s * 100) / 100})">` +
            `<g class="ginkgo-leaf">${leafMarkup(i % 3 === 0 ? "tone-b" : "tone-a")}</g></g>`;
    });
    let falling = "";
    for (let i = 0; i < 3; i++) {
        const x = 110 + i * 110 + rand() * 40;
        const y = 330 + rand() * 50;
        falling +=
            `<g transform="translate(${r(x)} ${r(y)}) scale(0.7)">` +
            `<g class="ginkgo-fall" data-rot="${Math.round(rand() * 360)}">${leafMarkup("tone-b")}</g></g>`;
    }
    return {
        viewBox: "0 0 460 420",
        markup: `<g class="motif-root"><path class="ginkgo-twig" d="${cubic(P)}"></path>${leaves}${falling}</g>`,
    };
}
