import mongoose from 'mongoose';

const userBlacklistTokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [true, 'Token is required to blacklist a user'],
    },
    
    expireAt: {
        type: Date,
        required: true,
        index: {
            expires: 0
        }
    }

}, {
    timestamps: true,
});

const userBlacklistTokenModel = mongoose.model('UserBlacklists', userBlacklistTokenSchema);

export default userBlacklistTokenModel;