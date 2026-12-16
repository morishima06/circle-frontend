import Head from "next/head";

import { StoreLayout } from "@/components/layout/store/StoreLayout";

import { usePasswordReset } from "@/features/customers/auth/hooks/usePasswordReset";
import { PasswordResetForm } from "@/features/customers/auth/components/PasswordResetForm";
import { PasswordResetComplete } from "@/features/customers/auth/components/PasswordResetComplete";

const PasswordResetPage = () => {
  const { isSubmitting, isSubmitted, submitPasswordReset } = usePasswordReset();

  return (
    <>
      <Head>
        <title>パスワード再発行 | CIRCLE</title>
      </Head>

      <main className="mx-auto w-full max-w-md px-4 py-16">
        <h1 className="mb-8 text-center text-2xl font-bold">
          パスワード再発行
        </h1>

        {isSubmitted ? (
          <PasswordResetComplete />
        ) : (
          <PasswordResetForm
            onSubmit={submitPasswordReset}
            isSubmitting={isSubmitting}
          />
        )}
      </main>
    </>
  );
};

PasswordResetPage.getLayout = (page: React.ReactNode) => (
  <StoreLayout>{page}</StoreLayout>
);

export default PasswordResetPage;
