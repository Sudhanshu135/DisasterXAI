import type { ChatData, ChatConversation, ChatUser } from "@/types/chat";

// Current user (JOYBOY based on the screenshot)
const currentUser: ChatUser = {
  id: "joyboy",
  name: "JOYBOY",
  username: "@JOYBOY",
  avatar: "/avatars/user_joyboy.png",
  isOnline: true,
};

// Other users
const users: Record<string, ChatUser> = {
  krimson: {
    id: "krimson",
    name: "KRIMSON",
    username: "@KRIMSON",
    avatar: "/avatars/user_krimson.png",
    isOnline: true,
  },
  mati: {
    id: "mati",
    name: "MATI",
    username: "@MATI",
    avatar: "/avatars/user_mati.png",
    isOnline: false,
  },
  pek: {
    id: "pek",
    name: "PEK",
    username: "@KRIMSON",
    avatar: "/avatars/user_pek.png",
    isOnline: true,
  },
  rampant: {
    id: "rampant",
    name: "RAMPANT",
    username: "@RAMPANT.WORKS",
    avatar: "/avatars/user_mati.png",
    isOnline: false,
  },
};

// Mock conversations
const conversations: ChatConversation[] = [
  {
    id: "conv-krimson",
    participants: [currentUser, users.krimson],
    unreadCount: 1,
    lastMessage: {
      id: "msg-krimson-1",
      content: "All search and rescue units in Sector 7 are now on standby. Minimal damage reported.",
      timestamp: "2026-07-10T16:00:00Z",
      senderId: "krimson",
      isFromCurrentUser: false,
    },
    messages: [
      {
        id: "msg-krimson-1",
        content: "All search and rescue units in Sector 7 are now on standby. Minimal damage reported.",
        timestamp: "2026-07-10T16:00:00Z",
        senderId: "krimson",
        isFromCurrentUser: false,
      },
    ],
  },
  {
    id: "conv-mati",
    participants: [currentUser, users.mati],
    unreadCount: 0,
    lastMessage: {
      id: "msg-mati-1",
      content: "Medical supplies have reached the camp. We are now distributing them to the affected zones.",
      timestamp: "2026-06-06T14:30:00Z",
      senderId: "mati",
      isFromCurrentUser: false,
    },
    messages: [
      {
        id: "msg-mati-1",
        content: "Medical supplies have reached the camp. We are now distributing them to the affected zones.",
        timestamp: "2026-06-06T14:30:00Z",
        senderId: "mati",
        isFromCurrentUser: false,
      },
    ],
  },
  {
    id: "conv-pek",
    participants: [currentUser, users.pek],
    unreadCount: 0,
    lastMessage: {
      id: "msg-pek-last",
      content: "Copy that, commander. Initiating the flood gate override sequence now.",
      timestamp: "2026-06-06T12:15:00Z",
      senderId: "joyboy",
      isFromCurrentUser: true,
    },
    messages: [
      {
        id: "msg-pek-1",
        content: "JOYBOY, are you seeing the levels at the Mumbai canal?",
        timestamp: "2026-06-06T12:05:00Z",
        senderId: "pek",
        isFromCurrentUser: false,
      },
      {
        id: "msg-pek-2",
        content: "They just jumped by 2 meters in the last hour.",
        timestamp: "2026-06-06T12:05:00Z",
        senderId: "pek",
        isFromCurrentUser: false,
      },
      {
        id: "msg-pek-3",
        content: "Confirming.",
        timestamp: "2026-06-06T12:08:00Z",
        senderId: "joyboy",
        isFromCurrentUser: true,
      },
      {
        id: "msg-pek-4",
        content: "Sensor malfunction or actual surge?",
        timestamp: "2026-06-06T12:08:00Z",
        senderId: "joyboy",
        isFromCurrentUser: true,
      },
      {
        id: "msg-pek-5",
        content: "Looks like a surge. Recommend immediate gate override.",
        timestamp: "2026-06-06T12:11:00Z",
        senderId: "pek",
        isFromCurrentUser: false,
      },
      {
        id: "msg-pek-6",
        content: "Standing by for your command.",
        timestamp: "2026-06-06T12:11:00Z",
        senderId: "pek",
        isFromCurrentUser: false,
      },
      {
        id: "msg-pek-last",
        content: "Copy that, commander. Initiating the flood gate override sequence now.",
        timestamp: "2026-06-06T12:15:00Z",
        senderId: "joyboy",
        isFromCurrentUser: true,
      },
    ],
  },
  {
    id: "conv-rampant",
    participants: [currentUser, users.rampant],
    unreadCount: 0,
    lastMessage: {
      id: "msg-rampant-1",
      content: "The evacuation route B is compromised. Directing survivors to the secondary extraction point.",
      timestamp: "2026-06-04T09:30:00Z",
      senderId: "rampant",
      isFromCurrentUser: false,
    },
    messages: [
      {
        id: "msg-rampant-1",
        content: "The evacuation route B is compromised. Directing survivors to the secondary extraction point.",
        timestamp: "2026-06-04T09:30:00Z",
        senderId: "rampant",
        isFromCurrentUser: false,
      },
    ],
  },
];

export const mockChatData: ChatData = {
  currentUser,
  conversations,
};
