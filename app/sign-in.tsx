import { Link } from "expo-router";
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
import { SignInFormValues } from "@/types/auth";

export default function SignInScreen() {
  const { login } = useAuthState();
  const { control, handleSubmit, setError } = useForm<SignInFormValues>({
    defaultValues: { username: "", password: "" },
  });

  const onSubmit = (data: SignInFormValues) => {
    const success = login(data.username.trim(), data.password);
    if (!success) {
      setError("password", {
        message: "Tên đăng nhập hoặc mật khẩu không đúng.",
      });
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.inner}>
        <Text style={styles.title}>Đăng nhập</Text>
        <Text style={styles.subtitle}>Chào mừng bạn trở lại!</Text>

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
          placeholder="Nhập mật khẩu"
          secureTextEntry
          control={control}
          rules={{ required: "Vui lòng nhập mật khẩu." }}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit(onSubmit)}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Đăng nhập</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Chưa có tài khoản? </Text>
          <Link href={"/create-account" as any} asChild>
            <TouchableOpacity>
              <Text style={styles.footerLink}>Đăng ký</Text>
            </TouchableOpacity>
          </Link>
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
