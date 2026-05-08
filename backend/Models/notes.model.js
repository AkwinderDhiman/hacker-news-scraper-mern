const mongoose = require('mongoose');

const notesSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    tags:{
        type: [String],
        default: []
    },
    isPinned: {
        type: Boolean,
        default: false
    }
    }
);
module.exports = mongoose.model('Notes', notesSchema);