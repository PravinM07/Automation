// Generate catchy social media caption using OpenAI
;(async () => {
  try {
    let videoPath
    try {
      videoPath = getContext("videoPath")
    } catch {
      videoPath = undefined
    }
    if (!videoPath || videoPath === "dummy_video.mp4") {
      console.warn("No real video asset found. Generating caption for a hypothetical auction scene.")
    }
    const prompt = "Write an engaging social media caption to promote an auction video scene with cinematic visuals, dramatic narration, and energetic atmosphere. " + (videoPath === "dummy_video.mp4" ? "(Note: No real video asset is available, this is for a planning/demo scenario.)" : "")
    const result = await TurboticOpenAI([{ role: "user", content: prompt }], {
      model: "gpt-4.1",
      temperature: 0
    })
    setContext("caption", result.content)
    console.log("Generated social media caption:", result.content)
  } catch (e) {
    console.error(e)
    process.exit(1)
  }
})()

