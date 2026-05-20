import { useNavigate } from 'react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast';

import { verifyUser } from '../../Services/auth.api';

export const useVerificationHook = () => {
    const navigate = useNavigate();

    const queryClient = useQueryClient();

    const verificationMutation = useMutation({
        mutationFn: verifyUser,
        onSuccess: (data) => {
            toast.success(data?.message);
            navigate("/login");
        }
    })

    return {
        handleVerification: verificationMutation.mutate,

        isLoading: verificationMutation.isPending,

        isError: verificationMutation.isError
    }
}