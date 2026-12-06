/**
 * Media resolver
 * ---------------------------------------------------------------
 * Assets are loaded with Vite's import.meta.glob so the site still
 * builds and renders when an image or video has not been added yet.
 * Missing files are resolved to `null` and the UI shows a clean
 * denim-textured placeholder instead of a broken asset.
 *
 * Drop your files into:
 *   src/assets/images/  (jpg, jpeg, png, webp, avif, gif, svg)
 *   src/assets/videos/  (mp4, webm + optional -thumb.jpg images)
 */

const imageModules = import.meta.glob('/src/assets/images/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

const videoModules = import.meta.glob('/src/assets/videos/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

const SUPPORTED = /\.(jpe?g|png|webp|avif|gif|svg|mp4|webm)$/i

const assetMap = Object.entries({ ...imageModules, ...videoModules }).reduce(
  (map, [path, url]) => {
    if (!SUPPORTED.test(path)) return map
    const fileName = path.split('/').pop()
    if (fileName) map[fileName.toLowerCase()] = url
    return map
  },
  {},
)

/**
 * Return the resolved URL for an asset file name.
 * @param {string | null | undefined} fileName
 * @returns {string | null}
 */
export function getAsset(fileName) {
  if (!fileName) return null
  return assetMap[fileName.toLowerCase()] ?? null
}
