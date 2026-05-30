export default async function handler(req, res) {
    try {
        const response = await fetch('https://api.github.com/users/stefan-37/repos', {
            headers: {
                Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
                'User-Agent': 'node-fetch', // GitHub API requires a User-Agent header
            },
        });

        if (!response.ok) {
            return res.status(response.status).json({ error: 'Failed to fetch repositories' });
        }

        const data = await response.json();
        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}