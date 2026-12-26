export default async function handler(req, res) {
  const { playlistId } = req.query;
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!playlistId) {
    return res.status(400).json({ error: "Missing playlistId" });
  }

  if (!apiKey) {
    return res.status(500).json({ error: "YOUTUBE_API_KEY is not configured on Vercel" });
  }

  try {
    const videos = [];
    let pageToken = "";

    do {
      const url = new URL("https://youtube.googleapis.com/youtube/v3/playlistItems");
                url.searchParams.set("part", "snippet");
                url.searchParams.set("maxResults", "50");
                url.searchParams.set("playlistId", playlistId);
                url.searchParams.set("key", apiKey);
            if (pageToken) url.searchParams.set("pageToken", pageToken);

      const response = await fetch(url.toString());
      if (!response.ok) {
        return res.status(response.status).json({ error: `YouTube API error: ${response.status}` });
      }

      const data = await response.json();

      for (const item of data.items || []) {
        const vid = item.snippet?.resourceId?.videoId;
        const title = item.snippet?.title;
        if (!vid || title === "Private video" || title === "Deleted video") continue;

        const thumb =
          item.snippet?.thumbnails?.medium?.url ||
          item.snippet?.thumbnails?.default?.url ||
          `https://i.ytimg.com/vi/${vid}/mqdefault.jpg`;

        videos.push({ id: vid, title, thumb });
      }

      pageToken = data.nextPageToken || "";
    } while (pageToken);

    return res.status(200).json({ videos });
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch playlist videos" });
  }
}
