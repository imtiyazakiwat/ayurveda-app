import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

export default function VoiceAssistantScreen({ navigation }) {
  const [isListening, setIsListening] = useState(false);

  const messages = [
    {
      id: 1,
      sender: 'assistant',
      text: "Hello! Tap the circle and tell me how you're feeling today.",
      time: '10:30 AM',
    },
    {
      id: 2,
      sender: 'user',
      text: "I've been feeling a bit tired and stressed lately.",
      time: '10:31 AM',
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <View style={{ flex: 1 }} />
        <TouchableOpacity>
          <Ionicons name="ellipsis-vertical" size={24} color={COLORS.text} />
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
        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageWrapper,
              message.sender === 'user' && styles.messageWrapperUser,
            ]}
          >
            {message.sender === 'assistant' && (
              <View style={styles.avatarContainer}>
                <View style={styles.avatar}>
                  <Ionicons name="leaf" size={20} color={COLORS.primary} />
                </View>
              </View>
            )}
            <View
              style={[
                styles.messageBubble,
                message.sender === 'user' && styles.messageBubbleUser,
              ]}
            >
              {message.sender === 'assistant' && (
                <Text style={styles.senderName}>AyurAI</Text>
              )}
              <Text
                style={[
                  styles.messageText,
                  message.sender === 'user' && styles.messageTextUser,
                ]}
              >
                {message.text}
              </Text>
            </View>
            {message.sender === 'user' && (
              <View style={styles.userAvatarContainer}>
                <View style={[styles.avatar, styles.userAvatar]}>
                  <Text style={styles.userAvatarText}>Y</Text>
                </View>
              </View>
            )}
          </View>
        ))}
        {messages.map((message) => (
          <View key={`${message.id}-time`} style={styles.timeContainer}>
            <Text style={styles.timeText}>
              {message.sender === 'user' ? 'You' : 'AyurAI'} {message.time}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.stopButton}>
          <Ionicons name="stop-circle" size={24} color="#FFFFFF" />
          <Text style={styles.buttonText}>Stop</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.textButton}>
          <Ionicons name="create-outline" size={24} color={COLORS.lightPurple} />
          <Text style={styles.textButtonText}>Switch to Text</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F3F0',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  voiceContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  pulseOuter: {
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(155, 126, 189, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulseMiddle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(155, 126, 189, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  micButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.lightPurple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.text,
    marginTop: 24,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  messageWrapper: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  messageWrapperUser: {
    flexDirection: 'row-reverse',
  },
  avatarContainer: {
    marginRight: 8,
  },
  userAvatarContainer: {
    marginLeft: 8,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.lightGreen,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userAvatar: {
    backgroundColor: COLORS.lightPurple,
  },
  userAvatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  messageBubble: {
    maxWidth: '75%',
    backgroundColor: COLORS.cardBackground,
    padding: 12,
    borderRadius: 16,
    borderTopLeftRadius: 4,
  },
  messageBubbleUser: {
    backgroundColor: '#E8E0F0',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 4,
  },
  senderName: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 4,
  },
  messageText: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 20,
  },
  messageTextUser: {
    color: COLORS.text,
  },
  timeContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  timeText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 12,
  },
  stopButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.accent,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  textButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.cardBackground,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.lightPurple,
  },
  textButtonText: {
    color: COLORS.lightPurple,
    fontSize: 16,
    fontWeight: '600',
  },
});
