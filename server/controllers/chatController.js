const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

// Get or create a conversation between current user and seller for a specific car
exports.getOrCreateConversation = async (req, res) => {
  try {
    const { sellerId, carId } = req.body;
    const userId = req.user.id;

    if (userId === sellerId) {
      return res.status(400).json({ message: "You cannot chat with yourself" });
    }

    // Check if conversation already exists
    let conversation = await Conversation.findOne({
      participants: { $all: [userId, sellerId] },
      carId: carId,
    }).populate('participants', 'name email');

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [userId, sellerId],
        carId: carId,
      });
      conversation = await conversation.populate('participants', 'name email');
    }

    res.status(200).json({ conversation });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all conversations for the logged-in user
exports.getUserConversations = async (req, res) => {
  try {
    const userId = req.user.id;
    const conversations = await Conversation.find({
      participants: userId,
    })
      .populate('participants', 'name email')
      .populate('carId', 'brand model imageUrls')
      .sort({ updatedAt: -1 });

    res.status(200).json({ conversations });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get messages for a specific conversation
exports.getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const messages = await Message.find({ conversationId }).sort({ createdAt: 1 });
    res.status(200).json({ messages });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
