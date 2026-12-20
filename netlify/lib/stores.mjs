import { getStore } from '@netlify/blobs'

export function blobStore(name) {
  return getStore({ name, consistency: 'strong' })
}

export function wishlistStore() {
  return blobStore('wishlists')
}

export function statsBlobStore() {
  return blobStore('stats')
}
