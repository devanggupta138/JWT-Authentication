import { createContext, useEffect, useState } from "react";
import {
    getCurrentUser,
    logout as logoutService,
} from "../services/authService";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const refreshUser = async () => {

        setLoading(true);

        try {

            const data = await getCurrentUser();

            setUser(data);

        } catch (error) {

            setUser(null);

        } finally {

            setLoading(false);

        }

    };

    const logout = async () => {

        try {

            await logoutService();

        } catch (error) {

            console.log(error);

        }

        setUser(null);

    };

    useEffect(() => {

        refreshUser();

    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                refreshUser,
                logout,
                setUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}