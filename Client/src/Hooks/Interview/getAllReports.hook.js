import { useQuery } from '@tanstack/react-query'

import { getAllInterviewReports } from '../../Services/interview.api'

export const useGetAllReportsHook = () => {
    
    const { data, isLoading, isError } = useQuery({
        queryKey: ["reports"],
        queryFn: getAllInterviewReports,
        retry: false,
        staleTime: 1000 * 60 * 5 // 5 min
    })

    return {
        data,

        getIsLoading: isLoading,

        getIsError: isError
    }
}