const express = require('express');
const router = express.Router();
const {
  getOrCreateConversation,
  getUserConversations,
  getMessages,
} = require('../controllers/chatController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.post('/conversation', getOrCreateConversation);
router.get('/conversations', getUserConversations);
router.get('/messages/:conversationId', getMessages);

module.exports = router;
