import { useQuery } from '@tanstack/react-query'
import { getMeUser } from '../../Services/auth.api'

export const useGetMeHook = () => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['user'],
        // react-query provides an AbortController signal we can forward to axios
        queryFn: ({ signal }) => getMeUser({ signal }),
        staleTime: 1000 * 60 * 60 // 1 hr
    })

    return {
        data,
        isLoading,
        isError,
        error
    }
}
