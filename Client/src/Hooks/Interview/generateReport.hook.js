import { useNavigate } from 'react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

import { generateInterviewReport } from '../../Services/interview.api'

export const useGenerateReportHook = () => {
    const queryClient = useQueryClient();

    const navigate = useNavigate();

    const generateReportMutation = useMutation({
        mutationFn: generateInterviewReport,
        onSuccess: (data) => {
            if (!data) {
                console.log("No report has generated...!")
                return
            };
            const id = data?.interviewReport?._id;
            queryClient.invalidateQueries(["report"]);
            toast.success(data?.message)
            navigate(`/interview/${id}`);
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || "Failed to generate Interview Report")
        }
    })
    return {
        handleGenerateReport: generateReportMutation.mutate,

        generateIsLoading: generateReportMutation.isPending,

        generateIsError: generateReportMutation.isError
    }
}