import { useEffect, useState } from 'react'
import { createMMKV } from 'react-native-mmkv'
import { StateStorage } from 'zustand/middleware'

export const createStorage = (id: string) => {
  const mmkv = createMMKV({ id })
  const storage: StateStorage = {
    getItem: (name) => mmkv.getString(name) ?? null,
    setItem: (name, value) => mmkv.set(name, value),
    removeItem: (name) => mmkv.remove(name),
  }
  return storage
}

type Store = {
  persist: {
    hasHydrated: () => boolean
    onFinishHydration: (fn: () => void) => () => void
  }
}
export const useHydration = (store: Store) => {
  const [hydrated, setHydrated] = useState(store.persist.hasHydrated)

  useEffect(() => {
    const unsubscribe = store.persist.onFinishHydration(() => setHydrated(true))
    return () => unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return hydrated
}
