import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [isLoading, setIsLoading] = useState(false);

  // Validación del correo electrónico
  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value.trim()) {
      setEmailError('Ingresa tu correo electrónico.');
      return false;
    }

    if (!emailRegex.test(value.trim())) {
      setEmailError('Ingresa un correo electrónico válido.');
      return false;
    }

    setEmailError('');
    return true;
  };

  // Validación de la contraseña
  const validatePassword = (value: string) => {
    if (!value.trim()) {
      setPasswordError('Ingresa tu contraseña.');
      return false;
    }

    if (value.length < 6) {
      setPasswordError(
        'La contraseña debe tener al menos 6 caracteres.'
      );
      return false;
    }

    setPasswordError('');
    return true;
  };

  // Conexión del Login móvil con la API REST
  const handleLogin = async () => {
    if (isLoading) {
      return;
    }

    const validEmail = validateEmail(email);
    const validPassword = validatePassword(password);

    if (!validEmail || !validPassword) {
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch(
        'http://192.168.20.45:3001/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        Alert.alert(
          'OSCRIP',
          data.message || 'No fue posible iniciar sesión.'
        );
        return;
      }

      console.log('Respuesta del Backend:', data);

      Alert.alert(
        'OSCRIP',
        data.message || 'Inicio de sesión procesado correctamente.'
      );
    } catch (error) {
      console.error('Error de conexión:', error);

      Alert.alert(
        'Error de conexión',
        'No fue posible comunicarse con el Backend de OSCRIP.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Recuperación de contraseña
  const handleForgotPassword = () => {
    Alert.alert(
      'Recuperar contraseña',
      'Esta funcionalidad será desarrollada posteriormente.'
    );
  };

  // Creación de cuenta
  const handleCreateAccount = () => {
    Alert.alert(
      'Crear cuenta',
      'La pantalla de registro será desarrollada posteriormente.'
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo de OSCRIP */}
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>OSCRIP</Text>
          </View>

          {/* Formulario de Login */}
          <View style={styles.card}>
            <Text style={styles.title}>Iniciar sesión</Text>

            <Text style={styles.subtitle}>
              Ingresa a tu cuenta
            </Text>

            {/* Correo electrónico */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Correo electrónico
              </Text>

              <TextInput
                style={[
                  styles.input,
                  emailError ? styles.inputError : null,
                ]}
                placeholder="Correo electrónico"
                placeholderTextColor="#9CA3AF"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);

                  if (emailError) {
                    setEmailError('');
                  }
                }}
                onBlur={() => validateEmail(email)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />

              {emailError ? (
                <Text style={styles.errorText}>
                  {emailError}
                </Text>
              ) : null}
            </View>

            {/* Contraseña */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Contraseña
              </Text>

              <TextInput
                style={[
                  styles.input,
                  passwordError ? styles.inputError : null,
                ]}
                placeholder="Contraseña"
                placeholderTextColor="#9CA3AF"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);

                  if (passwordError) {
                    setPasswordError('');
                  }
                }}
                onBlur={() => validatePassword(password)}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
              />

              {passwordError ? (
                <Text style={styles.errorText}>
                  {passwordError}
                </Text>
              ) : null}
            </View>

            {/* Recuperación de contraseña */}
            <TouchableOpacity
              style={styles.forgotButton}
              onPress={handleForgotPassword}
              disabled={isLoading}
            >
              <Text style={styles.forgotText}>
                ¿Olvidaste tu contraseña?
              </Text>
            </TouchableOpacity>

            {/* Botón de inicio de sesión */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                isLoading ? styles.loginButtonDisabled : null,
              ]}
              onPress={handleLogin}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              <Text style={styles.loginButtonText}>
                {isLoading
                  ? 'Iniciando sesión...'
                  : 'Iniciar sesión'}
              </Text>
            </TouchableOpacity>

            {/* Crear cuenta */}
            <View style={styles.registerContainer}>
              <Text style={styles.registerText}>
                ¿No tienes una cuenta?
              </Text>

              <TouchableOpacity
                onPress={handleCreateAccount}
                disabled={isLoading}
              >
                <Text style={styles.registerLink}>
                  Crear cuenta
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Pie de pantalla */}
          <Text style={styles.footer}>
            OSCRIP · Plataforma de servicios digitales
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#7C3AED',
  },

  container: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 28,
  },

  logo: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#FFFFFF',
  },

  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 24,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 8,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },

  inputGroup: {
    marginBottom: 16,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 7,
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#111827',
  },

  inputError: {
    borderColor: '#DC2626',
  },

  errorText: {
    marginTop: 5,
    fontSize: 12,
    color: '#DC2626',
  },

  forgotButton: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },

  forgotText: {
    fontSize: 13,
    color: '#2563EB',
    fontWeight: '600',
  },

  loginButton: {
    height: 50,
    borderRadius: 10,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },

  loginButtonDisabled: {
    opacity: 0.65,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  registerContainer: {
    alignItems: 'center',
    marginTop: 22,
  },

  registerText: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 5,
  },

  registerLink: {
    fontSize: 14,
    color: '#7C3AED',
    fontWeight: '700',
  },

  footer: {
    marginTop: 24,
    textAlign: 'center',
    color: '#EDE9FE',
    fontSize: 11,
  },
});