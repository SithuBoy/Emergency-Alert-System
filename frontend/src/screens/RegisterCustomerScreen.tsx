import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';

export interface RegisterCustomerData {
  fullName: string;
  username: string;
  email: string;
  phoneNumber: string;
  password: string;
}

interface RegisterCustomerScreenProps {
  onRegister: (data: RegisterCustomerData) => void;
  onBackToLogin: () => void;
  loading?: boolean;
  error?: string;
}

export default function RegisterCustomerScreen({
  onRegister,
  onBackToLogin,
  loading = false,
  error = '',
}: RegisterCustomerScreenProps): React.JSX.Element {
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');

  const inputStyle = {
    height: 48,
    borderWidth: 1,
    borderColor: '#dce3e9',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#0c2742',
    backgroundColor: '#f8fafc',
  } as const;

  const handleRegister = () => {
    setValidationError('');

    if (
      !fullName.trim() ||
      !username.trim() ||
      !email.trim() ||
      !phoneNumber.trim() ||
      !password ||
      !confirmPassword
    ) {
      setValidationError('Please complete all fields.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    if (password.length < 8) {
      setValidationError('Password must contain at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setValidationError('Passwords do not match.');
      return;
    }

    onRegister({
      fullName: fullName.trim(),
      username: username.trim(),
      email: email.trim(),
      phoneNumber: phoneNumber.trim(),
      password,
    });
  };

  const renderLabel = (label: string) => (
    <Text className="mb-2 text-sm font-semibold text-dmeas-navy">{label}</Text>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#0c2742' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingVertical: 32,
          paddingHorizontal: 20,
        }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo */}
        <View className="mb-5 items-center">
          <View
            style={{
              width: 90,
              height: 90,
              backgroundColor: '#ffffff',
              borderRadius: 22,
              alignItems: 'center',
              justifyContent: 'center',
              padding: 8,
              borderWidth: 1,
              borderColor: '#edf0f3',
            }}
          >
            <Image
              source={require('../../assets/images/logo.png')}
              style={{
                width: 74,
                height: 74,
                resizeMode: 'contain',
              }}
            />
          </View>
        </View>

        {/* Heading */}
        <View className="mb-6 items-center">
          <Text
            style={{
              color: '#fd6f03',
              fontSize: 26,
              fontWeight: '800',
              marginBottom: 6,
            }}
          >
            Create Account
          </Text>

          <Text className="text-center text-sm text-slate-500">
            Register to access the DMEAS platform
          </Text>
        </View>

        <View
          style={{
            width: '100%',
            maxWidth: 440,
            alignSelf: 'center',
            backgroundColor: '#ffffff',
            borderRadius: 22,
            padding: 26,
          }}
        >
          {/* Full name */}
          <View className="mb-4">
            {renderLabel('Full Name')}

            <TextInput
              value={fullName}
              onChangeText={setFullName}
              placeholder="Enter your full name"
              placeholderTextColor="#94a3b8"
              style={inputStyle}
              autoCapitalize="words"
            />
          </View>

          {/* Username */}
          <View className="mb-4">
            {renderLabel('Username')}

            <TextInput
              value={username}
              onChangeText={setUsername}
              placeholder="Choose a username"
              placeholderTextColor="#94a3b8"
              style={inputStyle}
              autoCapitalize="none"
            />
          </View>

          {/* Email */}
          <View className="mb-4">
            {renderLabel('Email Address')}

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email address"
              placeholderTextColor="#94a3b8"
              style={inputStyle}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Phone */}
          <View className="mb-4">
            {renderLabel('Phone Number')}

            <TextInput
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              placeholder="Enter your phone number"
              placeholderTextColor="#94a3b8"
              style={inputStyle}
              keyboardType="phone-pad"
            />
          </View>

          {/* Password */}
          <View className="mb-4">
            {renderLabel('Password')}

            <View className="relative justify-center">
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Create a password"
                placeholderTextColor="#94a3b8"
                style={{ ...inputStyle, paddingRight: 75 }}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />

              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: 14,
                  paddingVertical: 8,
                }}
              >
                <Text className="text-xs font-semibold text-dmeas-cyan">
                  {showPassword ? 'HIDE' : 'SHOW'}
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Confirm password */}
          <View className="mb-5">
            {renderLabel('Confirm Password')}

            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Re-enter your password"
              placeholderTextColor="#94a3b8"
              style={inputStyle}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
          </View>

          {/* Error message */}
          {!!(validationError || error) && (
            <View
              style={{
                backgroundColor: '#fff1f0',
                borderRadius: 8,
                padding: 12,
                marginBottom: 16,
              }}
            >
              <Text className="text-sm text-red-600">{validationError || error}</Text>
            </View>
          )}

          {/* Create account button */}
          <Pressable
            onPress={handleRegister}
            disabled={loading}
            style={{
              height: 50,
              backgroundColor: loading ? '#fca66d' : '#fd6f03',
              borderRadius: 10,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 20,
            }}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text className="text-base font-bold text-white">Create Account</Text>
            )}
          </Pressable>

          {/* Login link */}
          <View className="flex-row justify-center items-center">
            <Text className="text-sm text-slate-500">Already have an account? </Text>

            <Pressable onPress={onBackToLogin}>
              <Text className="text-sm font-bold text-dmeas-orange">Sign In</Text>
            </Pressable>
          </View>
        </View>

        {/* Footer */}
        <Text className="mt-6 text-xs text-slate-400">
          Disaster Management & Emergency Alert System
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
