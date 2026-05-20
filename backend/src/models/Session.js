import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';

const sessionSchema = new mongoose.Schema(
  {
    requestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'SwapRequest',
      required: true,
      unique: true,
    },
    userAId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    userBId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    scheduledAt: {
      type: Date,
      default: null,
    },
    meetingLink: {
      type: String,
      default: '',
    },
    sessionNote: {
      type: String,
      maxlength: 1000,
      default: '',
    },
    status: {
      type: String,
      enum: ['upcoming', 'completed', 'cancelled'],
      default: 'upcoming',
    },
    resources: [
      {
        title: { type: String },
        url: { type: String },
      },
    ],
    completedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

sessionSchema.index({ userAId: 1 });
sessionSchema.index({ userBId: 1 });
sessionSchema.index({ status: 1 });
sessionSchema.plugin(mongoosePaginate);

export default mongoose.model('Session', sessionSchema);
