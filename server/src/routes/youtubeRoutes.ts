import express, { Request, Response } from 'express'

const router = express.Router();

router.get('/search', async (req: Request, res: Response) => {
    try {
        const query = String(req.query.q || '').trim();

        if (!query) {
            return res.status(400).json({
                message: "Please enter a song name",
            });
        }

        const ApiKey = process.env.YouTube_Api_key;

        if (!ApiKey) {
            return res.status(500).json({
                message: 'this api key is not working'
            });
        }

        const url = new URL(
            'https://www.googleapis.com/youtube/v3/search'
        );

        url.searchParams.set('part', 'snippet');
        url.searchParams.set('q', query);
        url.searchParams.set('type', 'video');
        url.searchParams.set('videoEmbeddable', 'true');
        url.searchParams.set('videoCategoryId', '10');
        url.searchParams.set('maxResults', '10');
        url.searchParams.set('key', ApiKey)

        const response = await fetch(url);

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({
                message: data.error?.message || "YouTube API error"
            });
        }

        const songs = data.items.map((item: any) => ({
            videoId: item.id.videoId,
            title: item.snippet.title,
            artist: item.snippet.channelTitle,
            thumbnail: item.snippet.thumbnails.default?.url || item.snippet.default?.url,
        }));

        return res.status(200).json({
            count: songs.length,
            songs,
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Something went wrong suraj(1)'
        });
    }
});

export default router;