import { useContext } from 'react';
import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { logoutUser } from '../../Services/auth.api';
import { AuthContext } from '../../Context/auth.context.jsx';

export const useLogoutHook = () => {
    const navigate = useNavigate();
    const { setToken } = useContext(AuthContext);
    const queryClient = useQueryClient();

    const logoutMutation = useMutation({
        mutationFn: logoutUser,
        onSuccess: (data) => {
            setToken(null);
            // cancel any in-flight user requests and immediately clear the cached user
            queryClient.cancelQueries(['user']);
            queryClient.setQueryData(['user'], { message: data?.message, user: null });
            queryClient.invalidateQueries(['user']);
            toast.success(data?.message);
            navigate('/login');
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