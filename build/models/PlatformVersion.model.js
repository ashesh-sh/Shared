"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlatformVersion = void 0;
var mongoose_1 = require("mongoose");
var PlatformVersionSchema = new mongoose_1.Schema({
    downloadURL: {
        type: String,
        required: true,
    },
    iosGameVersion: {
        type: Number,
    },
    androidGameVersion: {
        type: Number,
    },
    iosDownloadCount: {
        type: Number,
    },
    androidDownloadCount: {
        type: Number,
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
PlatformVersionSchema.statics.build = function (attrs) {
    return new PlatformVersion(attrs);
};
var PlatformVersion = (0, mongoose_1.model)('PlatformVersion', PlatformVersionSchema, 'platformVersions');
exports.PlatformVersion = PlatformVersion;
