import { View, Text, Alert, KeyboardAvoidingView, Platform, ScrollView, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router';
import { useSignUp } from '@clerk/clerk-expo';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

import VerifyEmail from './verify-email';
import { authStyles } from '../../assets/styles/auth.styles';
import { COLORS } from '../../constants/colors';

const SignUp = () => {
  const router = useRouter();

  const { isLoaded, signUp } = useSignUp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pendingVerification, setPendingVerification] = useState(false);

  const handleSignUp = async () => {
    if (!email || !password) {
      Alert.alert("Opa!", "Preencha todos os campos.")
      return;
    }

    if (password.length < 6) {
      Alert.alert("Opa!", "Sua senha precisa ter pelo menos 6 caracteres.");
      return;
    }

    if (!isLoaded) return;

    setLoading(true);

    try {
      await signUp.create({ emailAddress: email, password });
      await signUp.prepareEmailAddressVerification({strategy: "email_code"});
      setPendingVerification(true);
    } catch (err) {
      Alert.alert("Erro", err.errors?.[0]?.message || "Algo deu errado ao criar sua conta. Tente novamente.");
      console.error(JSON.stringify(err, null, 2))
    } finally {
      setLoading(false)
    }
  };

  if(pendingVerification) return <VerifyEmail email={email} onBack={() => setPendingVerification(false)}/>

  return (
    <View style={authStyles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
        style={authStyles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={authStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={authStyles.imageContainer}>
            <Image
              source={require("../../assets/images/i2.png")}
              contentFit='contain'
              style={authStyles.image}
            />
          </View>

          <Text style={authStyles.title}>Bem vindo!</Text>
          
          {/*FORM*/}
          <View style={authStyles.formContainer}>
            <View style={authStyles.inputContainer}>
              <TextInput 
                style={authStyles.textInput}
                placeholder="Seu Email"  
                placeholderTextColor={COLORS.textLight}
                value={email}
                onChangeText={setEmail}
                keyboardType='email-address'
                autoCapitalize='none'
              />
            </View>

            <View style={authStyles.inputContainer}>
              <TextInput
                style={authStyles.textInput}
                placeholder="Sua Senha"  
                placeholderTextColor={COLORS.textLight}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize='none'
              />
              <TouchableOpacity
                style={authStyles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}
                activeOpacity={.8}
              >
                <Ionicons
                  name={showPassword ? "eye-outline" : "eye-off-outline"}
                  size={22}
                  color={COLORS.textLight}
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[authStyles.authButton, loading && authStyles.buttonDisabled]}
              onPress={handleSignUp}
              disabled={loading}
              activeOpacity={.8}
            >
              <Text style={authStyles.buttonText}>
                { loading ? "Cadastrando..." : "Criar Conta" }
              </Text>
            </TouchableOpacity>

            {/* Sign In */}
            <TouchableOpacity 
              style={authStyles.linkContainer}
              onPress={() => router.push("/(auth)/sign-in")}
            >
              <Text style={authStyles.linkText}>
                Já possui uma conta? <Text style={authStyles.link}>Conecte-se!</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

export default SignUp;