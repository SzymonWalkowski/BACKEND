const Activity = require('../models/Activity');

exports.getMostPlayedTracks = async (req, res) => {
    try {
        // To jest ten zaawansowany Pipeline Agregacji (4% pkt)
        const stats = await Activity.aggregate([
            { $match: { action: 'PLAY' } }, // 1. Filtruj tylko odtworzenia
            {
                $group: {
                    _id: '$trackId',
                    totalPlays: { $sum: 1 }
                }
            }, // 2. Pogrupuj po ID utworu i zlicz
            { $sort: { totalPlays: -1 } }, // 3. Sortuj od największej liczby
            { $limit: 5 } // 4. Weź tylko top 5
        ]);

        res.status(200).json({
            status: 'success',
            data: stats
        });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};