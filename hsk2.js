/* =====================================================================
   DỮ LIỆU HSK 2 — trang web tự đọc file này.
   Cách thêm bài: chép khối BÀI MẪU bên dưới vào giữa hai dấu [ ] của LESSONS,
   thay nội dung, mỗi bài cách nhau bằng dấu phẩy. Số bài tự đánh theo thứ tự.
   Khi LESSONS còn trống, web chỉ hiện HSK 1.
   ===================================================================== */
window.HSK2 = {
  LESSONS: [

  ],

  /* Không bắt buộc. Chủ đề từ vựng; để trống thì mỗi bài là một chủ đề.
     Ví dụ: {id:'food', icon:'🍜', t:'Ăn uống', w:'鱼 面条 西瓜'}   (các từ cách nhau bằng dấu cách) */
  TOPICS: [],

  /* Không bắt buộc. Hình minh họa cho từ: {'鱼':'🐟'} */
  PIC: {}
};

/* ==================== BÀI MẪU (chỉ để tham khảo) ====================
{
  zh: '你想吃什么？', py: 'Nǐ xiǎng chī shénme?', vi: 'Bạn muốn ăn gì?',
  goal: ['Hỏi và nói món muốn ăn', 'Dùng 觉得 để nêu ý kiến'],

  // Từ mới: [chữ Hán, pinyin, từ loại, nghĩa]
  v: [
    ['鱼', 'yú', 'danh từ', 'cá'],
    ['觉得', 'juéde', 'động từ', 'cảm thấy, cho rằng'],
    ['好吃', 'hǎochī', 'tính từ', 'ngon'],
    ['一起', 'yìqǐ', 'phó từ', 'cùng nhau']
  ],

  // Ngữ pháp: t = tên, d = giải thích, e = ví dụ [câu, pinyin, nghĩa]
  g: [
    { t: 'Nêu ý kiến với 觉得', d: 'Chủ ngữ + 觉得 + nhận xét.',
      e: [['我觉得鱼很好吃。', 'Wǒ juéde yú hěn hǎochī.', 'Tôi thấy cá rất ngon.']] }
  ],

  // Bài khóa: [tên, [[người nói, câu, pinyin, nghĩa], ...], bối cảnh, [[câu hỏi, [A, B, C], số thứ tự đáp án đúng tính từ 0], ...]]
  d: [
    ['Bài khóa 1 · Ở nhà hàng', [
      ['A', '你想吃什么？', 'Nǐ xiǎng chī shénme?', 'Bạn muốn ăn gì?'],
      ['B', '我想吃鱼。', 'Wǒ xiǎng chī yú.', 'Tôi muốn ăn cá.'],
      ['A', '这里的鱼好吃吗？', 'Zhèlǐ de yú hǎochī ma?', 'Cá ở đây có ngon không?'],
      ['B', '我觉得很好吃。', 'Wǒ juéde hěn hǎochī.', 'Tôi thấy rất ngon.']
    ], 'Hai người bạn gọi món.', [['B想吃什么？', ['鱼', '米饭', '苹果'], 0]]]
  ],

  // Không bắt buộc: điền từ (＿＿ là chỗ trống)
  fill: { bank: ['鱼', '觉得', '一起'], items: [['我＿＿这个菜很好吃。', '觉得'], ['我们＿＿去吧。', '一起']] },

  // Không bắt buộc: từ mở rộng [chữ, pinyin, nghĩa, nhóm]
  x: [['面条', 'miàntiáo', 'mì sợi', 'Đồ ăn']]
}
===================================================================== */
