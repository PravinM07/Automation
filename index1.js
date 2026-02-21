// Update: Construct a flexible Firefly video generation request with robust fallback for planning fields
// Supported request fields: prompt, aspect_ratio, style, seed, reference_image_id, narration (if available)

let fireflyToken, fireflyClientId
try {
  fireflyToken = getContext("fireflyAccessToken")
} catch (e) {
  console.error("Missing 'fireflyAccessToken' in context. Authentication step may have failed.")
  process.exit(1)
}
try {
  fireflyClientId = getContext("fireflyClientId")
} catch (e) {
  console.warn("Missing 'fireflyClientId' in context. Step may still proceed if not strictly required.")
  fireflyClientId = undefined
}
// Merge planning/defaults with context customizations using safe getContext logic
function safeGetContext(key, fallback) {
  try {
    return getContext(key)
  } catch (e) {
    console.warn(`Context key '${key}' not set, using fallback default.`)
    return fallback
  }
}
const prompt = safeGetContext("videoPrompt", "Create a dynamic promotional auction video with cinematic visuals, competitive bidding, energetic mood, dramatic narration, and sound effects tailored for social media.")
const aspectRatio = safeGetContext("videoAspectRatio", "16:9")
const style = safeGetContext("videoStyle", undefined)
const seed = safeGetContext("videoSeed", undefined)
const referenceImageId = safeGetContext("referenceImageId", undefined)
const narration = safeGetContext("videoNarration", undefined)
// Add additional planning or auction fields as needed

const videoRequest = {
  prompt,
  aspect_ratio: aspectRatio
}
if (style) videoRequest.style = style
if (seed) videoRequest.seed = seed
if (referenceImageId) videoRequest.reference_image_id = referenceImageId
if (narration) videoRequest.narration = narration

// Allow custom planning fields via context for modular workflow
// To customize, upstream steps or users should set context keys: 'videoPrompt', 'videoAspectRatio', 'videoStyle', 'videoSeed', 'referenceImageId', 'videoNarration'

setContext("videoRequest", videoRequest)
console.log("Constructed flexible Firefly video generation request (planning enabled):", videoRequest)
console.log("To customize request fields, set them in context before this step: videoPrompt, videoAspectRatio, videoStyle, videoSeed, referenceImageId, videoNarration")
