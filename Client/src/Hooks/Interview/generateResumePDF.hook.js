import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

import { generateResumePdf } from '../../Services/interview.api'

export const useGeneratePdfHook = () => {
    const queryClient = useQueryClient();

    const generatePdfMutation = useMutation({
        mutationFn: generateResumePdf,
        onSuccess: (data, variables) => {
            console.log("generate Pdf Mutation data: ", data)
            const url = window.URL.createObjectURL(
                new Blob([data], {type: "application/pdf"})
            );

            toast.success("Successfully generated resume PDF")

            const link = document.createElement("a");
            link.href = url;
            link.download = `resume_${variables.interviewReportId}.pdf`;
            link.click()
        },
        onError: () => {
            toast.error("Failed to generate resume PDF")
        }
    })

    return {
        handleGenerateResumePdf: generatePdfMutation.mutate,

        pdfIsLoading: generatePdfMutation.isPending,

        pdfIsError: generatePdfMutation.isError
    }
}