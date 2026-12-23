import type { StoredList } from '../types'
import { tagListItems } from './affiliate'

const INDEX = 'giftlink:index'
const MY_LISTS = 'giftlink:my-lists'
const listKey = (id: string) => `giftlink:list:${id}`

export type MyListRecord = {
  id: string
  title: string
  occasion: string
  itemCount: number
  editToken: string
  editLink: string
  shareLink: string
  updatedAt: string
}

function myListRecord(list: StoredList): MyListRecord {
  return {
    id: list.id,
    title: list.recipient.trim() || 'Untitled wishlist',
    occasion: list.occasion || '',
    itemCount: list.items.length,
    editToken: list.ownerKey,
    editLink: `/me/${list.id}#k=${encodeURIComponent(list.ownerKey)}`,
    shareLink: `/s/${list.id}`,
    updatedAt: list.updatedAt,
  }
}

function writeMyLists(lists: MyListRecord[]) {
  localStorage.setItem(MY_LISTS, JSON.stringify(lists))
}

export function loadIndex(): string[] {
  try {
    return JSON.parse(localStorage.getItem(INDEX) || '[]') as string[]
  } catch {
    return []
  }
}

export function loadList(id: string): StoredList | null {
  try {
    const raw = localStorage.getItem(listKey(id))
    return raw ? tagListItems(JSON.parse(raw) as StoredList) : null
  } catch {
    return null
  }
}

export function saveList(list: StoredList) {
  const tagged = tagListItems(list)
  localStorage.setItem(listKey(tagged.id), JSON.stringify(tagged))
  const ids = loadIndex()
  if (!ids.includes(tagged.id)) {
    localStorage.setItem(INDEX, JSON.stringify([tagged.id, ...ids]))
  }
  const records = loadMyLists().filter((entry) => entry.id !== tagged.id)
  writeMyLists([myListRecord(tagged), ...records])
}

export function removeList(id: string) {
  localStorage.removeItem(listKey(id))
  localStorage.setItem(INDEX, JSON.stringify(loadIndex().filter((x) => x !== id)))
  writeMyLists(loadMyLists().filter((entry) => entry.id !== id))
}

export function loadMyLists(): MyListRecord[] {
  try {
    const raw = JSON.parse(localStorage.getItem(MY_LISTS) || '[]') as unknown
    if (Array.isArray(raw) && raw.length) {
      return raw.filter((entry): entry is MyListRecord => Boolean(entry && typeof entry === 'object' && 'id' in entry))
    }
  } catch {
    /* rebuild from the full lists below */
  }
  return loadAllLists().map(myListRecord)
}

export function loadAllLists(): StoredList[] {
  return loadIndex()
    .map(loadList)
    .filter((x): x is StoredList => Boolean(x))
}
