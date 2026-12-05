import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const PlayerSchema = new Schema({
  name:  { type: String, required: true },
  position:  String ,
  team: String ,
  rating: Number,
  age: Number,
  created_at: Date,
  updated_at: Date,
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
},

});



export default mongoose.model('Player', PlayerSchema);
