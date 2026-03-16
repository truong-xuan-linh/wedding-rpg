export const weddingData = {
  bride: {
    name: "Lê Thị Hạnh",
    nickname: "Hạnh",
    class: "White Mage",
    level: 25,
    stats: {
      atk: "Tình Yêu ♾️",
      def: "Chung Thủy ♾️",
      spd: "Cùng Nhau ♾️",
      int: "Thấu Hiểu ♾️",
    },
  },
  groom: {
    name: "Nguyễn Văn Minh",
    nickname: "Minh",
    class: "Knight",
    level: 27,
    stats: {
      atk: "Tình Yêu ♾️",
      def: "Chung Thủy ♾️",
      spd: "Cùng Nhau ♾️",
      int: "Thấu Hiểu ♾️",
    },
  },
  weddingDate: "2025-06-15T11:00:00",
  venue: {
    name: "Diamond Palace",
    fullName: "Trung tâm Tiệc cưới Diamond Palace",
    address: "123 Đường Nguyễn Huệ, Q.1, TP.HCM",
    mapUrl: "https://maps.google.com/?q=123+Nguyen+Hue+Ho+Chi+Minh",
    time: "11:00 SA",
    date: "15/06/2025",
  },
  story: [
    {
      date: "09/2019",
      title: "Gặp nhau lần đầu",
      description:
        "Hai nhân vật xuất hiện trong cùng một Guild - Đại học Bách Khoa. Số phận sắp đặt hai hero gặp nhau!",
      icon: "⚔️",
      xp: 100,
      rarity: "COMMON",
      color: "#4169E1",
    },
    {
      date: "02/2020",
      title: "Quest: First Date",
      description:
        "Hoàn thành nhiệm vụ hẹn hò đầu tiên tại Café phố cổ. Chỉ số Chemistry tăng vọt!",
      icon: "💕",
      xp: 500,
      rarity: "RARE",
      color: "#FF69B4",
    },
    {
      date: "12/2022",
      title: "LEGENDARY EVENT: Cầu hôn",
      description:
        "Chú rể dùng Nhẫn Kim Cương +10 để unlock achievement 'Đính Hôn'. Cô dâu accept quest ngay lập tức!",
      icon: "💍",
      xp: 9999,
      rarity: "LEGENDARY",
      color: "#FFD700",
    },
    {
      date: "06/2025",
      title: "FINAL BOSS: Đám Cưới",
      description:
        "Lễ kết hôn thiêng liêng - Unlock chế độ: Vĩnh Cửu. Hai hero hợp nhất thành một đội bất bại!",
      icon: "👑",
      xp: 99999,
      rarity: "MYTHIC",
      color: "#FF4444",
    },
  ],
  photos: Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    src: `/images/${i + 1}.webp`,
    alt: `Kỷ niệm ${i + 1} - Hạnh & Minh`,
    caption: [
      "First Chapter",
      "Side Quest",
      "Hidden Area",
      "Bonus Stage",
      "Secret Level",
      "Epic Moment",
      "Rare Scene",
      "Golden Memory",
      "Crystal Memory",
      "Diamond Scene",
      "Legendary Shot",
      "Mythic Frame",
      "Rainbow Bridge",
      "Sacred Grove",
      "Sky Castle",
      "Deep Dungeon",
      "Final Map",
      "Boss Room",
      "Victory Hall",
      "Credits Roll",
    ][i],
  })),
  message: {
    bride:
      "Anh ơi, em đã tìm thấy người đồng hành trong cuộc phiêu lưu dài nhất đời mình. Cảm ơn anh đã chọn em làm đồng đội ❤️",
    groom:
      "Em là vật phẩm hiếm nhất mà anh tìm được trong cuộc đời. Hãy cùng anh chinh phục mọi dungeon của cuộc sống nhé 💙",
  },
  rsvp: {
    phone: "0901 234 567",
    deadline: "01/06/2025",
  },
  dressCode: "Formal / Lịch sự",
};

export const wishes = [
  {
    id: 1,
    name: "Trần Văn An",
    message:
      "Chúc mừng hai bạn! Mong các bạn mãi hạnh phúc bên nhau như một party huyền thoại không bao giờ tan! 🎉",
    timestamp: "2025-05-10",
    avatar: "⚔️",
    class: "Warrior",
  },
  {
    id: 2,
    name: "Nguyễn Thị Bình",
    message:
      "Cầu mong tình yêu của hai bạn như một epic quest không bao giờ kết thúc! Power level của tình yêu: MAX! 🧙",
    timestamp: "2025-05-11",
    avatar: "🧙",
    class: "Mage",
  },
  {
    id: 3,
    name: "Lê Minh Tuấn",
    message:
      "GG EZ! Hai bạn level up tình yêu thành công rồi! Achievement unlocked: Eternal Love! 🏆",
    timestamp: "2025-05-12",
    avatar: "🛡️",
    class: "Paladin",
  },
  {
    id: 4,
    name: "Phạm Thu Hà",
    message:
      "Chúc cô dâu chú rể hạnh phúc trăm năm! Mọi dungeon trong cuộc đời đều chinh phục được khi có nhau! 🌸",
    timestamp: "2025-05-13",
    avatar: "🌸",
    class: "Healer",
  },
];
