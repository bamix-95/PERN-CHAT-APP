import { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios";
import useRoomStore from "../stores/room.store";

import { toast } from "sonner";
import type { Room, Message } from "../@types";
import type { CreateRoomInput, UpdateRoomInput } from "../schemas/room.schema";
import { getErrorMessage } from "../lib/getErrorMessage";

export const useGetRooms = () => {
  const [isLoading, setIsLoading] = useState(false);
  const setRooms = useRoomStore((state) => state.setRooms);

  useEffect(() => {
    const fetchRooms = async () => {
      setIsLoading(true);
      try {
        const response = await axiosInstance.get<{ data: Room[] }>("/rooms");
        setRooms(response.data.data);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    fetchRooms();
  }, [setRooms]);

  return { isLoading };
};

export const useGetRoomById = (id: string) => {
  const [isLoading, setIsLoading] = useState(false);
  const setSelectedRoom = useRoomStore((state) => state.setSelectedRoom);
  const setMessages = useRoomStore((state) => state.setMessages);

  useEffect(() => {
    const fetchRoom = async () => {
      setIsLoading(true);
      try {
        const response = await axiosInstance.get<{
          data: { room: Room; messages: Message[] };
        }>(`/rooms/${id}`);
        setSelectedRoom(response.data.data.room);
        setMessages(response.data.data.messages);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    fetchRoom();
  }, [id, setMessages, setSelectedRoom]);

  return { isLoading };
};

export const useCreateRoom = () => {
  const [isLoading, setIsLoading] = useState(false);
  const addRoom = useRoomStore((state) => state.addRoom);

  const createRoom = async (
    payload: CreateRoomInput,
    onSuccess?: () => void,
  ) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post<{ data: Room }>(
        "/rooms",
        payload,
      );
      addRoom(response.data.data);
      toast.success("Room created successfully!");
      onSuccess?.();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { createRoom, isLoading };
};

export const useUpdateRoom = () => {
  const [isLoading, setIsLoading] = useState(false);
  const updateRoom = useRoomStore((state) => state.updateRoom);

  const update = async (
    id: string,
    payload: UpdateRoomInput,
    onSuccess?: () => void,
  ) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.patch<{ data: Room }>(
        `/rooms/${id}`,
        payload,
      );
      updateRoom(response.data.data);
      toast.success("Room updated successfully!");
      onSuccess?.();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { update, isLoading };
};

export const useDeleteRoom = () => {
  const [isLoading, setIsLoading] = useState(false);
  const deleteRoom = useRoomStore((state) => state.deleteRoom);

  const remove = async (id: string, onSuccess?: () => void) => {
    setIsLoading(true);
    try {
      await axiosInstance.delete(`/rooms/${id}`);
      deleteRoom(id);
      toast.success("Room deleted successfully!");
      onSuccess?.();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { remove, isLoading };
};
