import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";
import { handleFormError } from "@/lib/errors/handleFormError";
import {
  passwordUpdateSchema,
  type PasswordUpdateFormData,
} from "@/features/customers/auth/schemas/passwordSchema";

type PasswordUpdateFormProps = {
  onSubmit: (data: PasswordUpdateFormData) => Promise<void>;
  isSubmitting: boolean;
};

export const PasswordUpdateForm = ({
  onSubmit,
  isSubmitting,
}: PasswordUpdateFormProps) => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<PasswordUpdateFormData>({
    resolver: zodResolver(passwordUpdateSchema),
    defaultValues: {
      password: "",
      passwordConfirmation: "",
    },
  });

  const handleFormSubmit = async (data: PasswordUpdateFormData) => {
    try {
      await onSubmit(data);
    } catch (error) {
      handleFormError(error, setError);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
      <div className="mb-5">
        <InputField<PasswordUpdateFormData>
          label="新しいパスワード"
          name="password"
          type="password"
          autoComplete="new-password"
          register={register}
          error={errors.password}
          placeholder="新しいパスワード"
          size="sm"
          height="sm"
        />
      </div>

      <div className="mb-6">
        <InputField<PasswordUpdateFormData>
          label="新しいパスワード（確認）"
          name="passwordConfirmation"
          type="password"
          autoComplete="new-password"
          register={register}
          error={errors.passwordConfirmation}
          placeholder="もう一度入力してください"
          size="sm"
          height="sm"
        />
      </div>

      <Button
        type="submit"
        size="sm"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? "更新中..." : "パスワードを再設定する"}
      </Button>
    </form>
  );
};
