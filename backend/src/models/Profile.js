import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';

const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    bio: {
      type: String,
      maxlength: 500,
      default: '',
    },
    location: {
      type: String,
      maxlength: 100,
      default: '',
    },
    availability: {
      type: [String],
      enum: ['weekdays', 'weekends', 'mornings', 'evenings', 'flexible'],
      default: ['flexible'],
    },
    experienceLevel: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'expert'],
      default: 'beginner',
    },
    canTeachSkills: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Skill',
      },
    ],
    wantToLearnSkills: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Skill',
      },
    ],
    onlineMode: {
      type: Boolean,
      default: true,
    },
    socialLinks: {
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      twitter: { type: String, default: '' },
      website: { type: String, default: '' },
    },
    ratingAverage: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalRatings: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

profileSchema.index({ canTeachSkills: 1 });
profileSchema.index({ wantToLearnSkills: 1 });
profileSchema.index({ location: 'text' });
profileSchema.plugin(mongoosePaginate);

export default mongoose.model('Profile', profileSchema);
