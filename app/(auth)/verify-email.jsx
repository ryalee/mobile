import { View, Text, Alert, KeyboardAvoidingView, ScrollView, TextInput, TouchableOpacity, Platform } from 'react-native'
import { useState } from 'react'
import { useSignUp } from '@clerk/clerk-expo';
import { Image } from 'expo-image';
import { authStyles } from '../../assets/styles/auth.styles';
import { COLORS } from '../../constants/colors';

const VerifyEmail = ({ email, onBack }) => {
  const { isLoaded, signUp, setActive } = useSignUp();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerification = async () => {
    if (!isLoaded) return;
    setLoading(true);

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({ code });

      if(signUpAttempt.status === 'complete') {
        await setActive({session: signUpAttempt.createdSessionId})
      } else {
        Alert.alert("Opa!", "A verificação falhou. Por favor, tente novamente.");
        console.error(JSON.stringify(signUpAttempt, null, 2))
      }
    } catch (err) {
      Alert.alert("Erro", err.errors?.[0]?.message || "A verificação falhou.");
      console.error(JSON.stringify(err, null, 2));
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={authStyles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={authStyles.keyboardView}
        keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
      >
        <ScrollView
          contentContainerStyle={authStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={authStyles.imageContainer}>
            <Image
              source={require("../../assets/images/i3.png")}
              style={authStyles.image}
              contentFit='contain'
            />
          </View>

          <Text style={authStyles.title}>Verify your Email</Text>
          <Text style={authStyles.subtitle}>A verification code was sent to {email}</Text>

          <View style={authStyles.formContainer}>
            <TextInput
              style={authStyles.textInput}
              placeholder='Enter the verification code'
              placeholderTextColor={COLORS.textLight}
              value={code}
              onChangeText={setCode}
              keyboardType='number-pad'
              autoCapitalize='none'
            />

            <TouchableOpacity
              style={[authStyles.authButton, loading && authStyles.buttonDisabled]}
              onPress={handleVerification}
              disabled={loading}
              activeOpacity={.8}
            >
              <Text style={authStyles.buttonText}>
                {loading ? "Verifying..." : "Check"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={authStyles.linkContainer}
              onPress={onBack}
            >
              <Text style={authStyles.linkText}>
                <Text style={authStyles.link}>Back to sign up</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

export default VerifyEmail;