"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrustedPartner = void 0;
var mongoose_1 = require("mongoose");
var TrustedPartnerSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    socialLinks: {
        type: [
            {
                platform: { type: String, required: true },
                url: { type: String, required: true },
            },
        ],
        required: false,
        default: [],
    },
    contactNumber: { type: String, required: false },
    address: { type: String, required: false },
    imageLink: { type: String, required: false },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
    updatedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
}, {
    timestamps: true,
});
TrustedPartnerSchema.statics.build = function (attrs) {
    return new TrustedPartner(attrs);
};
var TrustedPartner = (0, mongoose_1.model)('TrustedPartner', TrustedPartnerSchema, 'trustedPartners');
exports.TrustedPartner = TrustedPartner;
