const axios = require("axios")
const fs = require("fs")
const { finished } = require("stream/promises")

;(async () => {
  try {
    let fireflyAssetUrl
    try {
      fireflyAssetUrl = getContext("fireflyAssetUrl")
    } catch {
      fireflyAssetUrl = undefined
    }
    if (!fireflyAssetUrl) {
      console.warn("No real asset URL set (Submit Video Generation Request was skipped). Using dummy video for workflow continuity.")
      const outPath = "dummy_video.mp4"
      fs.writeFileSync(outPath, "This is a placeholder file; video generation step was skipped.")
      setContext("videoPath", outPath)
      console.log("Dummy video asset created:", outPath)
      return
    }
    const outPath = "auction_scene_cinematic.mp4" // Save file in working dir
    const resp = await axios.get(fireflyAssetUrl, { responseType: "stream" })
    const stream = fs.createWriteStream(outPath)
    await finished(resp.data.pipe(stream))
    setContext("videoPath", outPath)
    console.log("Video asset saved:", outPath)
  } catch (e) {
    console.error(e)
    process.exit(1)
  }
})()
