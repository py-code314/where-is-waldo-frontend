/* --------------------------- Hooks ------------------------------ */
import { useState, useEffect } from 'react'

export const useFetchData = (url, options = {}) => {
  // Refetch data if value changes
  const { isNewScore } = options

  // State
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Abort controller
    const controller = new AbortController()
    const { signal } = controller

    // Fetch data
    const fetchData = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch(url, { signal })
        // Catch 301, 400, 404, 403, 500, etc
        if (!response.ok) {
          const errorData = await response.json()

          // Show validation errors along with other backend errors
          const isInvalidScene =
            Array.isArray(errorData.errors) && errorData.errors.length > 0
          const errorMsg = isInvalidScene
            ? "The scene you're trying to play doesn't exist. Choose a different game."
            : errorData.errorMsg

          // Throw error with backend error and catch it in 'catch' block
          const error = new Error(
            errorMsg || `HTTP error: Status ${response.status}`
          )
          error.status = response.status
          error.errorCode = isInvalidScene ? 'NOT_FOUND' : errorData.errorCode
          error.title = isInvalidScene
            ? 'Scene Not Found'
            : errorData.errorTitle

          throw error
        }

        const data = await response.json()

        setData(data)
      } catch (err) {
        // Network errors, DNS errors and invalid URLs are caught by 'catch' block
        console.error(err)

        // Stop fetching if aborted
        if (err.name === 'AbortError') {
          console.log('Fetch request cancelled successfully')
          return
        }

        setError(err)
        setData(null)
      } finally {
        /* Add condition to prevent isLoading becoming 'false'
        when aborting first fetch request in strict mode */
        if (!signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    fetchData()

    return () => controller.abort()
  }, [url, isNewScore])

  return { isLoading, data, error }
}
