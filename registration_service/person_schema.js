const schema_mongoose = require('mongoose');

const UserSchema = schema_mongoose.Schema(
    {
       id: { type: Number },
       name: { type: String },
       email: { type: String, unique: true },
       password: { type: String },
       mobile: { type: Number },
       role: { type: String, default: 'user' }
    }, 
    {
       timestamps: true
    }
);

module.exports = schema_mongoose.model('user_collection', UserSchema);