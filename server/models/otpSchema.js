import mongoose from "mongoose";
const otpSchema = new mongoose.Schema(
{
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        index: true
    },

    otp: {
        type: String,
        required: true
    },
    type:{
        type: String,
        required: true,
    },

    expiresAt: {
        type: Date,
        required: true,
        expires: 0
    }
},
{
    timestamps: true
});

const OTP = mongoose.model("OTP", otpSchema);

export default OTP;