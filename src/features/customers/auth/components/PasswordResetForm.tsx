import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";

import { passwordResetSchema } from "@/features/customers/auth/schemas/passwordSchema";
import type { PasswordResetFormData } from "@/features/customers/auth/schemas/passwordSchema";

import { handleFormError } from "@/lib/errors/handleFormError";

type Props = {
  onSubmit: (data: PasswordResetFormData) => Promise<void>;
  isSubmitting: boolean;
};

export const PasswordResetForm = ({ onSubmit, isSubmitting }: Props) => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<PasswordResetFormData>({
    resolver: zodResolver(passwordResetSchema),
    defaultValues: {
      email: "",
    },
  });

  const handleFormSubmit = async (data: PasswordResetFormData) => {
    console.log("① handleFormSubmit:", data);

    try {
      console.log("２ handleFormSubmit:", data);

      await onSubmit(data);
    } catch (error) {
      handleFormError(error, setError);
    }
  };

  return (
    <>
      <p className="mb-8 text-sm text-gray-600">
        ご登録のメールアドレスを入力してください。
        パスワード再設定の案内をお送りします。
      </p>

      <form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
        <div className="mb-4">
          <InputField<PasswordResetFormData>
            label="メールアドレス"
            name="email"
            type="email"
            autoComplete="email"
            register={register}
            error={errors.email}
            placeholder="example@example.com"
            size="sm"
            height="sm"
          />
        </div>

        {errors.root && (
          <p className="mb-4 text-sm text-red-500">{errors.root.message}</p>
        )}

        <Button
          type="submit"
          size="sm"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "送信中..." : "再設定メールを送信"}
        </Button>
      </form>
    </>
  );
};
