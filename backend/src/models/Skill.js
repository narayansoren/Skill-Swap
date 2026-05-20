import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
      maxlength: 80,
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    description: {
      type: String,
      maxlength: 300,
      default: '',
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

skillSchema.index({ name: 'text', description: 'text' });
skillSchema.index({ categoryId: 1 });
skillSchema.index({ name: 1, categoryId: 1 }, { unique: true });
skillSchema.plugin(mongoosePaginate);

export default mongoose.model('Skill', skillSchema);
