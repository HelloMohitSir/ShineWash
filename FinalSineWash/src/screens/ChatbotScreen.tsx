import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { colors, fontSize, fontWeight, spacing, radius, shadow } from '../theme/colors';
import { CHATBOT_RESPONSES } from '../data/chatbot';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: string;
}

const QUICK_PROMPTS = [
  'Show me packages',
  'Pick & drop info',
  'Membership benefits',
  'Cafe menu',
  'Working hours',
  'Book a wash',
];

const getBotResponse = (input: string): string => {
  const lower = input.toLowerCase().trim();
  for (const r of CHATBOT_RESPONSES) {
    for (const kw of r.keywords) {
      if (lower.includes(kw.toLowerCase())) return r.response;
    }
  }
  return "I'm not sure I understand. Try asking about packages, pricing, bookings, pick & drop, cafe, membership, hours, or location!";
};

export const ChatbotScreen: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      text: 'Namaste! 🙏 I\'m Shine Bot, your car wash assistant. How can I help you today?',
      sender: 'bot',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = {
      id: `m-${Date.now()}`,
      text: text.trim(),
      sender: 'user',
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const botMsg: Message = {
        id: `m-${Date.now() + 1}`,
        text: getBotResponse(text),
        sender: 'bot',
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setTyping(false);
    }, 900 + Math.random() * 700);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header title="Shine Assistant" subtitle="AI chatbot • 24/7" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          ref={scrollRef}
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: spacing.lg }}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((m) => (
            <View
              key={m.id}
              style={[
                styles.bubble,
                m.sender === 'user' ? styles.userBubble : styles.botBubble,
              ]}
            >
              {m.sender === 'bot' && (
                <View style={styles.botAvatar}>
                  <Ionicons name="sparkles" size={14} color={colors.white} />
                </View>
              )}
              <View
                style={[
                  styles.bubbleInner,
                  m.sender === 'user' ? styles.userInner : styles.botInner,
                ]}
              >
                <Text
                  style={[
                    styles.bubbleText,
                    m.sender === 'user' && { color: colors.white },
                  ]}
                >
                  {m.text}
                </Text>
              </View>
            </View>
          ))}

          {typing && (
            <View style={[styles.bubble, styles.botBubble]}>
              <View style={styles.botAvatar}>
                <Ionicons name="sparkles" size={14} color={colors.white} />
              </View>
              <View style={[styles.bubbleInner, styles.botInner]}>
                <View style={styles.typingRow}>
                  <ActivityIndicator size="small" color={colors.primary} />
                  <Text style={[styles.bubbleText, { marginLeft: 8 }]}>
                    typing...
                  </Text>
                </View>
              </View>
            </View>
          )}

          {messages.length <= 2 && (
            <View style={styles.promptsWrap}>
              <Text style={styles.promptsLabel}>Quick questions:</Text>
              <View style={styles.promptsRow}>
                {QUICK_PROMPTS.map((p) => (
                  <TouchableOpacity
                    key={p}
                    onPress={() => send(p)}
                    style={styles.promptChip}
                  >
                    <Text style={styles.promptText}>{p}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </ScrollView>

        <View style={styles.inputBar}>
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder="Ask anything..."
              placeholderTextColor={colors.textMuted}
              value={input}
              onChangeText={setInput}
              onSubmitEditing={() => send(input)}
              returnKeyType="send"
              multiline
            />
            <TouchableOpacity
              onPress={() => send(input)}
              disabled={!input.trim()}
              style={[styles.sendBtn, !input.trim() && { opacity: 0.5 }]}
            >
              <Ionicons name="send" size={18} color={colors.white} />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  bubble: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
    alignItems: 'flex-end',
  },
  userBubble: { justifyContent: 'flex-end' },
  botBubble: { justifyContent: 'flex-start' },
  botAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  bubbleInner: {
    maxWidth: '75%',
    padding: spacing.md,
    borderRadius: radius.lg,
  },
  userInner: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  botInner: {
    backgroundColor: colors.surface,
    borderBottomLeftRadius: 4,
    ...shadow.sm,
  },
  bubbleText: {
    fontSize: fontSize.sm,
    color: colors.text,
    lineHeight: 20,
  },
  typingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  promptsWrap: {
    marginTop: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
  },
  promptsLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    fontWeight: fontWeight.medium,
  },
  promptsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  promptChip: {
    backgroundColor: colors.primary + '15',
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    marginRight: 6,
    marginBottom: 6,
  },
  promptText: {
    fontSize: fontSize.xs,
    color: colors.primary,
    fontWeight: fontWeight.semibold,
  },
  inputBar: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.full,
    paddingLeft: spacing.md,
    paddingRight: 4,
    paddingVertical: 4,
  },
  input: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.text,
    maxHeight: 100,
    paddingVertical: spacing.sm,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
