"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Announcement = void 0;
var mongoose_1 = require("mongoose");
var AnnouncementSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
    },
    message: {
        type: String,
        required: true,
    },
    isMaintenance: {
        type: Boolean,
        default: false,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
    updatedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
}, {
    timestamps: true,
});
AnnouncementSchema.statics.build = function (attrs) {
    return new Announcement(attrs);
};
var Announcement = (0, mongoose_1.model)('Announcement', AnnouncementSchema, 'announcements');
exports.Announcement = Announcement;
