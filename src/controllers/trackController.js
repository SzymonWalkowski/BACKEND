// Warstwa prezentacji - tylko odbiera request i wysyła odpowiedź
exports.getAllTracks = (req, res, next) => {
    try {
        res.status(200).json({
            status: 'success',
            data: { tracks: [] }
        });
    } catch (err) {
        next(err); // Przekazuje błąd do globalnego handlera
    }
};