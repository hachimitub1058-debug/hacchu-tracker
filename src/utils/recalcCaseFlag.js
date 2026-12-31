import { getDocs, query, updateDoc, where } from 'firebase/firestore'
import { caseDocRef, ordersCollection } from '../firebase/firestore'
import { SIMPLE_CATEGORIES } from './categories'

export async function recalcCaseFlag(caseId) {
  const q = query(ordersCollection(caseId), where('ordered', '==', false))
  const snapshot = await getDocs(q)
  // 確認ボタンのないカテゴリは未確認件数に含めない
  const count = snapshot.docs.filter((d) => !SIMPLE_CATEGORIES.includes(d.data().category)).length
  await updateDoc(caseDocRef(caseId), { unorderedCount: count })
}
