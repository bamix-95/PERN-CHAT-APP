import { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios";
import useAuthStore from "../stores/auth.store";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import type { User } from "../@types";
import type { RegisterInput, LoginInput } from "../schemas/auth.schema";
import { getErrorMessage } from "../lib/getErrorMessage";

export const useRegister = () => {
  const [isLoading, setIsLoading] = useState(false);
  const setUser = useAuthStore((state) => state.setUser);
  const navigate = useNavigate();

  const register = async (payload: RegisterInput) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post<{ data: { user: User } }>(
        "/auth/register",
        payload,
      );
      setUser(response.data.data.user);
      toast.success("Account created successfully!");
      navigate("/rooms");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { register, isLoading };
};

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const setUser = useAuthStore((state) => state.setUser);
  const navigate = useNavigate();

  const login = async (payload: LoginInput) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post<{ data: { user: User } }>(
        "/auth/login",
        payload,
      );
      setUser(response.data.data.user);
      toast.success("Welcome back!");
      navigate("/rooms");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { login, isLoading };
};

export const useLogout = () => {
  const [isLoading, setIsLoading] = useState(false);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const signOut = async () => {
    setIsLoading(true);
    try {
      await axiosInstance.post("/auth/logout");
      logout();
      toast.success("Logged out successfully.");
      navigate("/login");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { signOut, isLoading };
};

export const useGetMe = () => {
  const [isLoading, setIsLoading] = useState(true);
  const setUser = useAuthStore((state) => state.setUser);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const response = await axiosInstance.get<{ data: { user: User } }>(
          "/auth/me",
        );
        setUser(response.data.data.user);
      } catch {
        logout();
      } finally {
        setIsLoading(false);
      }
    };

    fetchMe();
  }, [logout, setUser]);

  return { isLoading };
};
