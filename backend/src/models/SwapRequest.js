import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';

const swapRequestSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    offeredSkillId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill',
      required: true,
    },
    requestedSkillId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill',
      required: true,
    },
    message: {
      type: String,
      maxlength: 500,
      default: '',
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'cancelled', 'completed'],
      default: 'pending',
    },
    senderNote: {
      type: String,
      maxlength: 300,
      default: '',
    },
    receiverNote: {
      type: String,
      maxlength: 300,
      default: '',
    },
  },
  { timestamps: true }
);

// Prevent duplicate pending requests between same users for same skill
swapRequestSchema.index({ senderId: 1, receiverId: 1, status: 1 });
swapRequestSchema.index({ receiverId: 1 });
swapRequestSchema.index({ status: 1 });
swapRequestSchema.plugin(mongoosePaginate);

export default mongoose.model('SwapRequest', swapRequestSchema);
