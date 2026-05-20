import { useNavigate } from 'react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

import { registerUser } from '../../Services/auth.api'

export const useRegisterHook = () => {
    const navigate = useNavigate();

    const queryClient = useQueryClient();

    const registerMutation = useMutation({
        mutationFn: registerUser,
        onSuccess: (data) => {
            toast.success(data?.message)
            navigate("/register/verification");
        },
        onError: () => {
            toast.error("User with this email already exists")
        }
    })

    return {
        handleRegister: registerMutation.mutate,

        isLoading: registerMutation.isPending,

        isError: registerMutation.isError
    }
}