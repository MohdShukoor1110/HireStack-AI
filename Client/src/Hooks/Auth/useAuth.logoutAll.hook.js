import { useContext } from 'react';
import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { logoutAllUser, setAuthToken } from '../../Services/auth.api';
import { AuthContext } from '../../Context/auth.context.jsx';

export const useLogoutAllHook = () => {
    const navigate = useNavigate();
    const { setToken } = useContext(AuthContext);
    const queryClient = useQueryClient();

    const logoutAllMutation = useMutation({
        mutationFn: logoutAllUser,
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
        handleLogoutAll: logoutAllMutation.mutate,
        isLogoutAllLoading: logoutAllMutation.isPending,
        isLogoutAllError: logoutAllMutation.isError
    };
};