const axios = require("axios")
const qs = require("qs")

;(async () => {
  try {
    console.log("Authenticating to Adobe Firefly API...")
    const clientId = process.env.FIREFLY_CLIENT_ID
    const clientSecret = process.env.FIREFLY_CLIENT_SECRET

    if (!clientId || !clientSecret) {
      throw new Error("Missing FIREFLY_CLIENT_ID or FIREFLY_CLIENT_SECRET environment variables.")
    }

    // Set fireflyClientId in context for downstream steps (atomic smart splice)
    setContext("fireflyClientId", clientId)

    const tokenUrl = "https://ims-na1.adobelogin.com/ims/token/v3"
    const payload = {
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: "client_credentials",
      scope: "openid,creative_sdk"
    }

    const response = await axios.post(tokenUrl, qs.stringify(payload), {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      }
    })

    if (!response.data.access_token) {
      throw new Error("Failed to obtain access token from Adobe IMS.")
    }

    setContext("fireflyAccessToken", response.data.access_token)
    console.log("Adobe Firefly authentication succeeded. Access token stored in context.")
  } catch (err) {
    console.error("Authentication failed:", err.message || err)
    process.exit(1)
  }
})()
