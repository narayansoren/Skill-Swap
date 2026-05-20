import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';

const reportSchema = new mongoose.Schema(
  {
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    reportedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    reportType: {
      type: String,
      enum: ['spam', 'harassment', 'fake_profile', 'inappropriate_content', 'other'],
      required: true,
    },
    description: {
      type: String,
      required: true,
      maxlength: 1000,
    },
    status: {
      type: String,
      enum: ['open', 'reviewed', 'resolved'],
      default: 'open',
    },
    adminNote: {
      type: String,
      maxlength: 500,
      default: '',
    },
  },
  { timestamps: true }
);

reportSchema.index({ reportedBy: 1 });
reportSchema.index({ reportedUser: 1 });
reportSchema.index({ status: 1 });
reportSchema.plugin(mongoosePaginate);

export default mongoose.model('Report', reportSchema);
