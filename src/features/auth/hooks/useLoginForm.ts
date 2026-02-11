import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { formSchema } from "../schema/formSchema";
import z from "zod";
import { auth } from "../lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FirebaseError } from "firebase/app";

const LOGIN_ERROR_MESSAGES: Record<string, string> = {
  "auth/invalid-email": "メールアドレスの形式が正しくありません。",
  "auth/user-disabled": "このアカウントは無効化されています。",
  "auth/user-not-found": "ユーザーが見つかりません。",
  "auth/wrong-password": "パスワードが正しくありません。",
  "auth/invalid-credential": "メールアドレスかパスワードが間違っています。",
  "auth/too-many-requests":
    "試行回数が多すぎます。しばらく時間を置いてお試しください。",
  "auth/network-request-failed":
    "通信状況が不安定です。接続を確認して再試行してください。",
  "auth/internal-error": "システムエラーが発生しました。",
};

const getErrorMessage = (errorCode?: string) => {
  return (
    (errorCode && LOGIN_ERROR_MESSAGES[errorCode]) ||
    "ログインに失敗しました。しばらくして再試行してください。"
  );
};

export const useLoginForm = () => {
  const [error, setError] = useState<string>("");
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<z.infer<typeof formSchema>> = async (data) => {
    try {
      setError("");
      await signInWithEmailAndPassword(auth, data.email, data.password);
      router.push("/");
    } catch (e: unknown) {
      const code = e instanceof FirebaseError ? e.code : undefined;
      setError(getErrorMessage(code));
    }
  };

  return { form, onSubmit, error };
};
