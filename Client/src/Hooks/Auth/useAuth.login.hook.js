import { useContext } from 'react';
import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { loginUser } from '../../Services/auth.api';
import { AuthContext } from '../../Context/auth.context.jsx';

export const useLoginHook = () => {
    const navigate = useNavigate();
    const { setToken } = useContext(AuthContext);
    const queryClient = useQueryClient();

    const loginMutation = useMutation({
        mutationFn: loginUser,
        onSuccess: (data) => {
            setToken(data?.accessToken);
            queryClient.setQueryData(['user'], {
                message: data?.message,
                user: data?.user
            });
            queryClient.invalidateQueries(['user']);
            toast.success(data?.message);
            navigate('/');
        },
        onError: () => {
            toast.error('Invalid email or password');
        }
    });

    return {
        handleLogin: loginMutation.mutate,
        isLoading: loginMutation.isPending,
        isError: loginMutation.isError
    };
};