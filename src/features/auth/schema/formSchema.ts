import { z } from "zod";

export const formSchema = z.object({
  email: z.email({ error: "正しいメールアドレスの形式で入力してください" }),
  password: z
    .string()
    .min(6, { error: "パスワードは6文字以上で入力してください。" })
    .max(64, { error: "パスワードは64文字以内で入力してください。" }),
});
