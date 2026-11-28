import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchListings } from '../store/slices/listingsSlice'
import { isLoading } from '../store/trackStatus'

// Loads the public listings and loads them again whenever the filters change
export default function useListings(filters = {}) {
  const dispatch = useDispatch()
  const { list, listStatus, listError } = useSelector((state) => state.listings)

  // empty filters are left out so the request to the server stays short
  const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== ''))
  const key = JSON.stringify(params)

  const load = () => dispatch(fetchListings(params))

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return { listings: list, loading: isLoading(listStatus), error: listError, reload: load }
}
