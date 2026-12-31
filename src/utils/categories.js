export const ORDER_CATEGORIES = ['料理', '返礼品', '生花', '胡蝶蘭', '果物', '納棺', 'マイクロ', '受付', '警備', '納骨', '診断書', '火葬代', '遺影写真']

// 進捗ステップを持つカテゴリ。id は Firestore の progress フィールドのキーになるため、
// label は変更してよいが id は変更・使い回しをしない
export const PROGRESS_STEPS = {
  診断書: [
    { id: 'certificateReceived', label: '預かり' },
    { id: 'certificateSubmitted', label: '提出' },
    { id: 'certificateHandedOver', label: '役場書類を当家へ渡し' },
  ],
  火葬代: [{ id: 'cremationFeeReceived', label: '預かった' }],
  遺影写真: [
    { id: 'portraitReceived', label: '預かり' },
    { id: 'portraitReturned', label: '返却' },
  ],
}

// 未確認／確認済みの区別を使わず、カテゴリを選ぶだけで追加するカテゴリ
export const SIMPLE_CATEGORIES = ['診断書', '火葬代', '遺影写真']

// 写真の添付を使わないカテゴリ。画面に出さないだけで、保存済みの photoPaths は残す
export const NO_PHOTO_CATEGORIES = ['診断書', '火葬代', '遺影写真']
