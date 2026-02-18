import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'fs';

const input = './public/logo_original_backup.png';
const output = './public/logo.png';

// First backup the original if not already done
import { existsSync, copyFileSync } from 'fs';
if (!existsSync(input)) {
    copyFileSync(output, input);
    console.log('Backed up original to logo_original_backup.png');
}

// Read the image as raw RGBA pixels
const image = sharp(input);
const { data, info } = await image
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const pixels = new Uint8Array(data.buffer);

function getIdx(x, y) {
    return (y * width + x) * channels;
}

function isNearWhite(idx, tolerance = 25) {
    return pixels[idx] > 255 - tolerance &&
        pixels[idx + 1] > 255 - tolerance &&
        pixels[idx + 2] > 255 - tolerance;
}

// BFS flood fill from all 4 corners to remove white background
const visited = new Uint8Array(width * height);
const queue = [];

// Seed from corners and edges
const seeds = [
    [0, 0], [width - 1, 0], [0, height - 1], [width - 1, height - 1],
];

for (const [sx, sy] of seeds) {
    const idx = getIdx(sx, sy);
    if (isNearWhite(idx) && !visited[sy * width + sx]) {
        queue.push([sx, sy]);
        visited[sy * width + sx] = 1;
    }
}

const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

while (queue.length > 0) {
    const [x, y] = queue.pop();
    const idx = getIdx(x, y);
    pixels[idx + 3] = 0; // make transparent

    for (const [dx, dy] of dirs) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        const npos = ny * width + nx;
        if (visited[npos]) continue;
        const nidx = getIdx(nx, ny);
        if (isNearWhite(nidx)) {
            visited[npos] = 1;
            queue.push([nx, ny]);
        }
    }
}

// Write back as PNG with transparency
await sharp(Buffer.from(pixels.buffer), {
    raw: { width, height, channels },
})
    .png()
    .toFile(output);

console.log(`✅ Background flood-fill removed! Saved to ${output}`);
