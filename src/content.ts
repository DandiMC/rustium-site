// Product facts that never change between languages. All copy lives in
// src/i18n/*.ts; this file only holds the repository, the fallback release and
// the screenshot paths.

export const brand = {
  name: 'Rustium',
  repo: 'https://github.com/DandiMC/Rustium',
  releases: 'https://github.com/DandiMC/Rustium/releases',
  // Last resort. The page reads the latest release from the GitHub API at
  // runtime; when that fails it uses the build-time snapshot
  // (dist/release-fallback.json) or the last version this browser saw, so this
  // constant is only reached if neither of those exists.
  version: '0.3.19',
  installer: 'Rustium-0.3.19-setup.exe',
  download: 'https://github.com/DandiMC/Rustium/releases/download/v0.3.19/Rustium-0.3.19-setup.exe',
  sizeBytes: 12_269_460,
  sha256: 'd978b78c06602c99758aaac0cedfc9f5b90bca27ccac5d5fc9a05552cd632257',
}

// Screenshots live in public/shots; paths are resolved against the deploy base.
export const shots = {
  launcher: 'shots/launcher.png',
  worlds: 'shots/launcher-worlds.png',
  performance: 'shots/launcher-performance.png',
  game: 'shots/classic012a.png',
} as const
