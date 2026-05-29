import { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useGetRooms } from "../hooks/useRoom";
import useRoomStore from "../stores/room.store";
import RoomList from "../components/rooms/RoomList";
import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";
import Spinner from "../components/ui/Spinner";
import CreateRoomForm from "../components/rooms/CreateRoomForm";
import usePageTitle from "../hooks/usePageTitle";

const RoomsPage = () => {
  usePageTitle("Rooms");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isLoading } = useGetRooms();
  const rooms = useRoomStore((state) => state.rooms);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
              Rooms
            </h1>
            <p className="text-sm text-muted">
              Join a room and start chatting in real time.
            </p>
          </div>
          <Button
            label="New Room"
            icon={Plus}
            onClick={() => setIsModalOpen(true)}
          />
        </div>

        {isLoading ? <Spinner /> : <RoomList rooms={rooms} />}
      </motion.div>

      <Modal
        title="Create a Room"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <CreateRoomForm onSuccess={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default RoomsPage;
