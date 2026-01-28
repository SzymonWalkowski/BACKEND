const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
    userId: { type: Number, required: true },
    action: { type: String, enum: ['PLAY', 'LIKE'], required: true },
    trackId: { type: Number, required: true },
    location: {
        type: { type: String, default: 'Point' },
        coordinates: { type: [Number], default: [18.64, 54.35] } // Współrzędne (Gdańsk)
    }
}, { timestamps: true });

// Wymaganie Zaawansowane: Indeks złożony i Przestrzenny (Geospatial)
activitySchema.index({ userId: 1, action: 1 });
activitySchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Activity', activitySchema, 'activities');