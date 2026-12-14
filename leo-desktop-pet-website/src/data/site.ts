// Everything you are likely to edit later lives in this file.
// To publish a new version: change VERSION and the file names/sizes below
// so they match the assets on the GitHub release page.

export const REPO = 'https://github.com/ahmadali10xo-ui/Leo-Desktop-Pet'
export const VERSION = '1.0.0'

const asset = (file: string) => `${REPO}/releases/download/v${VERSION}/${file}`

export const links = {
  repo: REPO,
  releases: `${REPO}/releases`,
  release: `${REPO}/releases/tag/v${VERSION}`,
}

export const downloads = {
  windows: {
    url: asset(`Leo-Setup-${VERSION}-Windows-x64.exe`),
    file: `Leo-Setup-${VERSION}-Windows-x64.exe`,
    size: '117 MB',
  },
  linuxAppImage: {
    url: asset(`Leo-${VERSION}-Linux-x64.AppImage`),
    file: `Leo-${VERSION}-Linux-x64.AppImage`,
    size: '122 MB',
  },
  linuxDeb: {
    url: asset(`Leo-${VERSION}-Linux-x64.deb`),
    file: `Leo-${VERSION}-Linux-x64.deb`,
    size: '98.5 MB',
  },
}

// Descriptions match what the app does today (see the repository README and source).
export const features = [
  {
    icon: 'cursor',
    title: 'Interactive Companion',
    text: 'Leo notices your cursor, reacts when you click him, and can follow your mouse around the screen.',
  },
  {
    icon: 'sparkle',
    title: 'Cute Animations',
    text: 'He idles, walks, runs, sits, sleeps, jumps, plays with his paws, and stretches, all in pixel-art animation.',
  },
  {
    icon: 'window',
    title: 'Desktop Interaction',
    text: 'Leo stays on top of your windows without getting in the way, and you can drag him wherever you like.',
  },
  {
    icon: 'monitors',
    title: 'Multi-Monitor Support',
    text: 'Leo can roam across every screen you have connected and hop from one monitor to the next.',
  },
  {
    icon: 'sliders',
    title: 'Customizable Experience',
    text: 'Pick his size, choose how close your cursor needs to be for him to react, and decide if he starts with your computer.',
  },
] as const
