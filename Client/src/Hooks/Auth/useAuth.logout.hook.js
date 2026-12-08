import { useContext } from 'react';
import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { logoutUser, setAuthToken } from '../../Services/auth.api';
import { AuthContext } from '../../Context/auth.context.jsx';

export const useLogoutHook = () => {
    const navigate = useNavigate();
    const { setToken } = useContext(AuthContext);
    const queryClient = useQueryClient();

    const logoutMutation = useMutation({
        mutationFn: logoutUser,
        onSuccess: async (data) => {
            setAuthToken(null);
            setToken(null);
            await queryClient.cancelQueries({ queryKey: ['user'] });
            queryClient.setQueryData(['user'], { message: data?.message, user: null });
            toast.success(data?.message);
            navigate('/login', { replace: true });
        },
        onError: () => {
            toast.error('Failed to logout');
        }
    });

    return {
        handleLogout: logoutMutation.mutate,
        isLoading: logoutMutation.isPending,
        isError: logoutMutation.isError
    };
};