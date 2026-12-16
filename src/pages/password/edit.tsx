import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, type ReactNode } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/Button";
import { StoreLayout } from "@/components/layout/store/StoreLayout";

import { PasswordUpdateForm } from "@/features/customers/auth/components/PasswordUpdateForm";

import { usePasswordToken } from "@/features/customers/auth/hooks/usePasswordToken";
import { usePasswordUpdate } from "@/features/customers/auth/hooks/usePasswordUpdate";

const PasswordEditPage = () => {
  const router = useRouter();

  const resetPasswordToken =
    typeof router.query.reset_password_token === "string"
      ? router.query.reset_password_token
      : "";

  // トークン検証
  const { isValidating, isTokenValid } = usePasswordToken(
    router.isReady ? resetPasswordToken : undefined,
  );

  // パスワード更新
  const { isSubmitting, isSubmitted, submitPasswordUpdate } =
    usePasswordUpdate(resetPasswordToken);

  // 更新成功後、ログイン画面へ遷移
  useEffect(() => {
    if (!isSubmitted) return;

    const redirect = async () => {
      await router.replace("/login");

      toast.success(
        "パスワードを変更しました。新しいパスワードでログインしてください。",
      );
    };

    void redirect();
  }, [isSubmitted, router]);
  return (
    <>
      <Head>
        <title>パスワード再設定 | CIRCLE</title>
      </Head>

      <main className="mx-auto w-full max-w-md px-4 py-16">
        <h1 className="mb-8 text-center text-2xl font-bold">
          パスワード再設定
        </h1>

        {!router.isReady || isValidating ? (
          <p className="text-center text-sm text-gray-600">
            リンクを確認しています...
          </p>
        ) : isTokenValid === false ? (
          <div className="text-center">
            <p className="mb-6 text-sm text-gray-600">
              リンクの有効期限が切れているか、無効なリンクです。
              再度メールを送信してください。
            </p>

            <Button
              type="button"
              size="sm"
              className="w-full"
              onClick={() => router.push("/password/new")}
            >
              パスワード再設定メールを送信する
            </Button>
          </div>
        ) : isTokenValid ? (
          <PasswordUpdateForm
            onSubmit={submitPasswordUpdate}
            isSubmitting={isSubmitting}
          />
        ) : null}
      </main>
    </>
  );
};

PasswordEditPage.getLayout = (page: ReactNode) => (
  <StoreLayout>{page}</StoreLayout>
);

export default PasswordEditPage;
