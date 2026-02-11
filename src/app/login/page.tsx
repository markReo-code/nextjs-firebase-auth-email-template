"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useLoginForm } from "@/features/auth/hooks/useLoginForm";

const LoginPage = () => {
  const { form, onSubmit, error } = useLoginForm();

  return (
    <div className="py-12">
      <div className="w-full max-w-[490px] mx-auto py-3 px-4 md:px-6">
        <h1 className="text-2xl font-semibold text-center mb-8">
          ログインページ
        </h1>
        {error ? (
          <p className="text-red-500 text-center mb-5">{error}</p>
        ) : null}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="">
            <div className="space-y-5 mb-10">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>メールアドレス</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="メールアドレスを入力してください"
                        {...field}
                        className="h-12"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>パスワード</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="パスワードを入力してください"
                        {...field}
                        className="h-12"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" className="w-full h-12 text-lg font-medium">
              ログイン
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default LoginPage;
