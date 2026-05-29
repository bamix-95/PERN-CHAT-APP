import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createRoomSchema,
  type CreateRoomInput,
} from "../../schemas/room.schema";
import { useCreateRoom } from "../../hooks/useRoom";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { Plus } from "lucide-react";

interface CreateRoomFormProps {
  onSuccess: () => void;
}

const CreateRoomForm = ({ onSuccess }: CreateRoomFormProps) => {
  const { createRoom, isLoading } = useCreateRoom();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateRoomInput>({
    resolver: zodResolver(createRoomSchema),
  });

  const onSubmit = async (values: CreateRoomInput) => {
    await createRoom(values, () => {
      reset();
      onSuccess();
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        id="name"
        label="Room Name"
        placeholder="e.g. General"
        error={errors.name?.message}
        {...register("name")}
      />
      <Input
        id="description"
        label="Description"
        placeholder="What is this room about?"
        error={errors.description?.message}
        {...register("description")}
      />
      <Button label="Create Room" icon={Plus} isLoading={isLoading} fullWidth />
    </form>
  );
};

export default CreateRoomForm;
