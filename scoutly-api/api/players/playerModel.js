import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const PlayerSchema = new Schema({
  name:  { type: String, required: true },
  position:  String ,
  team: String ,
  rating: { type: Number, min: 1, max: 10 },
  age: { type: Number, min: 14, max: 50 },
  height: String,
  weight: String,
  created_at: Date,
  updated_at: Date,
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
},

});

const nameValidator = (name) => {
  return /^[a-zA-Z\s]+$/.test(name);
}
PlayerSchema.path('name').validate(nameValidator);


export default mongoose.model('Player', PlayerSchema);
