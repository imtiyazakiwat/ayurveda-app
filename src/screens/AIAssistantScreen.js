import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

export default function AIAssistantScreen({ navigation }) {
  const [mode, setMode] = useState('text'); // 'text' or 'voice'
  const [message, setMessage] = useState('');
  const [isListening, setIsListening] = useState(false);

  const messages = [
    {
      id: 1,
      sender: 'assistant',
      text: "Hello! I'm your Ayurveda AI assistant. How can I help you today?",
      time: '10:30 AM',
    },
    {
      id: 2,
      sender: 'user',
      text: 'What are the benefits of Ashwagandha?',
      time: '10:31 AM',
    },
    {
      id: 3,
      sender: 'assistant',
      text: 'Ashwagandha is a powerful adaptogenic herb with numerous benefits:\n\n• Reduces stress and anxiety\n• Improves sleep quality\n• Boosts immunity\n• Enhances cognitive function\n• Supports hormonal balance\n\nWould you like to know about dosage or any specific use case?',
      time: '10:31 AM',
    },
  ];

  // Voice Mode UI
  if (mode === 'voice') {
    return (
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.aiAvatar}>
              <MaterialCommunityIcons name="robot" size={24} color={COLORS.primary} />
            </View>
            <View>
              <Text style={styles.headerTitle}>AyurAI Assistant</Text>
              <Text style={styles.headerSubtitle}>Voice Mode</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => setMode('text')}>
            <View style={styles.modeSwitch}>
              <Ionicons name="chatbubble" size={20} color={COLORS.primary} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Voice Animation */}
        <View style={styles.voiceContainer}>
          <View style={styles.pulseOuter}>
            <View style={styles.pulseMiddle}>
              <TouchableOpacity
                style={styles.micButton}
                onPress={() => setIsListening(!isListening)}
              >
                <Ionicons name="mic" size={48} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.statusText}>
            {isListening ? 'Listening...' : 'Tap to speak'}
          </Text>
        </View>

        {/* Chat Messages */}
        <ScrollView style={styles.messagesContainer} showsVerticalScrollIndicator={false}>
          {messages.map((msg) => (
            <View
              key={msg.id}
              style={[
                styles.messageWrapper,
                msg.sender === 'user' && styles.messageWrapperUser,
              ]}
            >
              {msg.sender === 'assistant' && (
                <View style={styles.avatarSmall}>
                  <MaterialCommunityIcons name="leaf" size={16} color={COLORS.primary} />
                </View>
              )}
              <View
                style={[
                  styles.messageBubble,
                  msg.sender === 'user' && styles.messageBubbleUser,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    msg.sender === 'user' && styles.messageTextUser,
                  ]}
                >
                  {msg.text}
                </Text>
              </View>
            </View>
          ))}
          <View style={{ height: 20 }} />
        </ScrollView>

        {/* Voice Controls */}
        <View style={styles.voiceControls}>
          <TouchableOpacity
            style={styles.stopButton}
            onPress={() => setIsListening(false)}
          >
            <Ionicons name="stop-circle" size={24} color="#FFFFFF" />
            <Text style={styles.buttonText}>Stop</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Text Mode UI
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.aiAvatar}>
            <MaterialCommunityIcons name="robot" size={24} color={COLORS.primary} />
          </View>
          <View>
            <Text style={styles.headerTitle}>AyurAI Assistant</Text>
            <Text style={styles.headerSubtitle}>Text Mode</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => setMode('voice')}>
          <View style={styles.modeSwitch}>
            <Ionicons name="mic" size={20} color={COLORS.primary} />
          </View>
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView style={styles.messagesContainer} showsVerticalScrollIndicator={false}>
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[styles.messageWrapper, msg.sender === 'user' && styles.messageWrapperUser]}
          >
            {msg.sender === 'assistant' && (
              <View style={styles.avatarSmall}>
                <MaterialCommunityIcons name="leaf" size={16} color={COLORS.primary} />
              </View>
            )}
            <View
              style={[
                styles.messageBubble,
                msg.sender === 'user' && styles.messageBubbleUser,
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  msg.sender === 'user' && styles.messageTextUser,
                ]}
              >
                {msg.text}
              </Text>
              <Text
                style={[
                  styles.messageTime,
                  msg.sender === 'user' && styles.messageTimeUser,
                ]}
              >
                {msg.time}
              </Text>
            </View>
          </View>
        ))}

        {/* Suggested Questions */}
        <View style={styles.suggestionsContainer}>
          <Text style={styles.suggestionsTitle}>Suggested questions:</Text>
          <TouchableOpacity style={styles.suggestionChip}>
            <Text style={styles.suggestionText}>How to improve digestion?</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.suggestionChip}>
            <Text style={styles.suggestionText}>Best herbs for sleep?</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.suggestionChip}>
            <Text style={styles.suggestionText}>What is my dosha type?</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Input */}
      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.attachButton}>
          <Ionicons name="add-circle-outline" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Ask me anything about Ayurveda..."
          placeholderTextColor={COLORS.textSecondary}
          value={message}
          onChangeText={setMessage}
          multiline
        />
        <TouchableOpacity style={styles.sendButton}>
          <Ionicons name="send" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: COLORS.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  aiAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.lightGreen,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  headerSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  modeSwitch: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightGreen,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  messageWrapper: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  messageWrapperUser: {
    flexDirection: 'row-reverse',
  },
  avatarSmall: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.lightGreen,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  messageBubble: {
    maxWidth: '75%',
    backgroundColor: COLORS.cardBackground,
    padding: 12,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
  },
  messageBubbleUser: {
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 4,
  },
  messageText: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 20,
    marginBottom: 4,
  },
  messageTextUser: {
    color: '#FFFFFF',
  },
  messageTime: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  messageTimeUser: {
    color: 'rgba(255,255,255,0.8)',
  },
  suggestionsContainer: {
    marginTop: 16,
  },
  suggestionsTitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  suggestionChip: {
    backgroundColor: COLORS.cardBackground,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  suggestionText: {
    fontSize: 14,
    color: COLORS.text,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.cardBackground,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 8,
  },
  attachButton: {
    padding: 4,
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    color: COLORS.text,
    maxHeight: 100,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Voice Mode Styles
  voiceContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  pulseOuter: {
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(107, 143, 113, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulseMiddle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(107, 143, 113, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  micButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.text,
    marginTop: 24,
  },
  voiceControls: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  stopButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.accent,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
