import axios from './axios';


export const register = async (username, email, password) => {
    try {
        const { data, status } = await axios.post(
            '/auth/register',
            { username, email, password },
            {
                headers: { 'Content-Type': 'application/json' },
                withCredentials: true
            }
        );

        return { data, status };
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error; // Re-throw to let the component handle it
    }
};

export const login = async (identifier, password) => {
    try {
        const { data, status } = await axios.post(
            '/auth/login',
            { identifier, password },
            {
                headers: { 'Content-Type': 'application/json' },
                withCredentials: true
            });
        return { data, status };
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error; // Re-throw to let the component handle it
    }
};

export const refreshToken = async () => {
    try {
        const { data, status } = await axios.post('/auth/refresh');
        return { data, status };
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error; // Re-throw to let the component handle it
    }
};

export const logout = async () => {
    try {
        const { data, status } = await axios.post('/auth/logout', {}, { withCredentials: true });
        return { data, status };
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error; // Re-throw to let the component handle it
    }
};
