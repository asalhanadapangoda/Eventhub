const mongoose = require('mongoose');

function requiredWhenPublished() {
  return this.isPublished !== false;
}

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      trim: true,
      index: true,
    },
    category: {
      type: String,
      enum: ['Delegation Visit', 'Visit', 'Events', 'Session', 'Technology', 'News', 'Innovation', 'Community'],
      default: 'Visit',
    },
    description: {
      type: String,
      trim: true,
      required: [requiredWhenPublished, 'Article summary is required'],
    },
    content: { type: String, trim: true, required: [requiredWhenPublished, 'Full article is required'] },
    author: { type: String, trim: true, default: '' },
    publishedDate: {
      type: String,
      required: [requiredWhenPublished, 'Published date is required'],
      trim: true,
    },
    publishedTime: {
      type: String,
      default: '',
      trim: true,
    },
    images: {
      type: [String],
      default: [],
      validate: {
        validator(images) {
          return images.length <= 4 && (!this.isPublished || images.length > 0);
        },
        message: 'Published articles need a cover photo and can have up to four gallery photos including the cover.',
      },
    },
    location: {
      type: String,
      default: 'TRACE Expert City, Colombo 10',
      trim: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    showOnHome: { type: Boolean, default: true },
    isPublished: {
      type: Boolean,
      default: true,
    },
    sourceUrl: {
      type: String,
      default: '',
      trim: true,
    },
    createdBy: {
      type: String,
      default: 'TRACE Admin',
      trim: true,
    },
  },
  { timestamps: true }
);

blogSchema.index({ publishedDate: -1, createdAt: -1 });
blogSchema.index({ category: 1, isPublished: 1 });

module.exports = mongoose.models.Blog || mongoose.model('Blog', blogSchema);

