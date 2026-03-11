import { router } from "expo-router";
import { useForm } from "react-hook-form";
import {
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { FormField } from "@/components/ui/form-field";
import { useAuthState } from "@/hooks/authState";
import { CreateAccountFormValues } from "@/types/auth";

export default function CreateAccountScreen() {
  const { register } = useAuthState();
  const { control, handleSubmit, getValues, setError } =
    useForm<CreateAccountFormValues>({
      defaultValues: { username: "", password: "", confirmPassword: "" },
    });

  const onSubmit = (data: CreateAccountFormValues) => {
    const success = register(data.username.trim(), data.password);
    if (success) {
      router.replace("/sign-in" as any);
    } else {
      setError("username", {
        message: "Tên đăng nhập đã tồn tại. Vui lòng chọn tên khác.",
      });
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.inner}>
        <Text style={styles.title}>Tạo tài khoản</Text>
        <Text style={styles.subtitle}>Tham gia ngay hôm nay!</Text>

        <FormField
          name="username"
          label="Tên đăng nhập"
          placeholder="Nhập tên đăng nhập"
          control={control}
          rules={{ required: "Vui lòng nhập tên đăng nhập." }}
        />

        <FormField
          name="password"
          label="Mật khẩu"
          placeholder="Nhập mật khẩu (ít nhất 6 ký tự)"
          secureTextEntry
          control={control}
          rules={{
            required: "Vui lòng nhập mật khẩu.",
            minLength: {
              value: 6,
              message: "Mật khẩu phải có ít nhất 6 ký tự.",
            },
          }}
        />

        <FormField
          name="confirmPassword"
          label="Xác nhận mật khẩu"
          placeholder="Nhập lại mật khẩu"
          secureTextEntry
          control={control}
          rules={{
            required: "Vui lòng xác nhận mật khẩu.",
            validate: (value: string) =>
              value === getValues("password") ||
              "Mật khẩu xác nhận không khớp.",
          }}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit(onSubmit)}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Đăng ký</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Đã có tài khoản? </Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.footerLink}>Đăng nhập</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  inner: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#11181C",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: "#687076",
    marginBottom: 36,
  },
  button: {
    height: 52,
    backgroundColor: "#0a7ea4",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 28,
  },
  footerText: {
    color: "#687076",
    fontSize: 14,
  },
  footerLink: {
    color: "#0a7ea4",
    fontSize: 14,
    fontWeight: "600",
  },
});
