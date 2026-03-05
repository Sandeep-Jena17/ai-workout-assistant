import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, Dimensions, StatusBar, Animated, FlatList,
  KeyboardAvoidingView, Platform, SafeAreaView
} from 'react-native';

const { width, height } = Dimensions.get('window');

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  bg:         '#0A0A0F',
  surface:    '#12121A',
  card:       '#1A1A26',
  border:     '#2A2A3A',
  accent:     '#6C63FF',
  accentSoft: '#6C63FF22',
  accentGlow: '#6C63FF44',
  green:      '#00E5A0',
  greenSoft:  '#00E5A022',
  orange:     '#FF6B35',
  orangeSoft: '#FF6B3522',
  pink:       '#FF3CAC',
  pinkSoft:   '#FF3CAC22',
  textPrimary:'#F0F0FF',
  textSec:    '#8888AA',
  textMuted:  '#44445A',
  white:      '#FFFFFF',
};

// ─── FONTS NOTE ────────────────────────────────────────────────────────────────
// Uses System fonts — for Expo add expo-font + @expo-google-fonts/sora

// ─────────────────────────────────────────────────────────────────────────────
//  SHARED COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

const GlowCard = ({ children, style, glow = C.accent }) => (
  <View style={[styles.glowCard, { shadowColor: glow }, style]}>
    {children}
  </View>
);

const Pill = ({ label, color = C.accent, bg }) => (
  <View style={[styles.pill, { backgroundColor: bg || color + '22', borderColor: color + '55' }]}>
    <Text style={[styles.pillText, { color }]}>{label}</Text>
  </View>
);

const StatBox = ({ label, value, unit, color = C.accent, icon }) => (
  <GlowCard style={styles.statBox} glow={color}>
    <Text style={styles.statIcon}>{icon}</Text>
    <Text style={[styles.statValue, { color }]}>{value}</Text>
    <Text style={styles.statUnit}>{unit}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </GlowCard>
);

const SectionHeader = ({ title, sub }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {sub && <Text style={styles.sectionSub}>{sub}</Text>}
  </View>
);

// ─────────────────────────────────────────────────────────────────────────────
//  SCREEN 1 — ONBOARDING
// ─────────────────────────────────────────────────────────────────────────────
const OnboardingScreen = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ name: '', weight: '', height: '', age: '', gender: 'Male', goal: 'Lose Weight' });
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const steps = [
    {
      title: "What's your name?",
      field: 'name', placeholder: 'Enter your name',
      hint: 'We\'ll personalise your experience'
    },
    {
      title: 'Current weight?',
      field: 'weight', placeholder: '87', unit: 'kg',
      hint: 'Used to calculate your calorie needs'
    },
    {
      title: 'Your height?',
      field: 'height', placeholder: '175', unit: 'cm',
      hint: 'Helps determine your BMI'
    },
    {
      title: 'How old are you?',
      field: 'age', placeholder: '28', unit: 'yrs',
      hint: 'Age affects your metabolism'
    },
    {
      title: 'Your goal?',
      field: 'goal', type: 'select',
      options: ['Lose Weight', 'Build Muscle', 'Stay Fit', 'Improve Endurance'],
    },
  ];

  const next = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
    ]).start();
    if (step < steps.length - 1) setStep(s => s + 1);
    else onComplete(data);
  };

  const s = steps[step];
  const progress = (step + 1) / steps.length;

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      {/* Header */}
      <View style={styles.onboardHeader}>
        <Text style={styles.logo}>⚡ FitAI</Text>
        <View style={styles.progressBar}>
          <Animated.View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
        <Text style={styles.stepCount}>{step + 1}/{steps.length}</Text>
      </View>

      <Animated.View style={[styles.onboardBody, { opacity: fadeAnim }]}>
        <Text style={styles.onboardTitle}>{s.title}</Text>

        {s.type === 'select' ? (
          <View style={styles.optionGrid}>
            {s.options.map(opt => (
              <TouchableOpacity
                key={opt}
                style={[styles.optionBtn, data[s.field] === opt && styles.optionBtnActive]}
                onPress={() => setData({ ...data, [s.field]: opt })}
              >
                <Text style={[styles.optionText, data[s.field] === opt && styles.optionTextActive]}>
                  {opt === 'Lose Weight' ? '🔥 ' : opt === 'Build Muscle' ? '💪 ' : opt === 'Stay Fit' ? '🧘 ' : '🏃 '}
                  {opt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.inputRow}>
            <TextInput
              style={styles.bigInput}
              value={data[s.field]}
              onChangeText={v => setData({ ...data, [s.field]: v })}
              placeholder={s.placeholder}
              placeholderTextColor={C.textMuted}
              keyboardType={s.unit ? 'numeric' : 'default'}
              autoFocus
            />
            {s.unit && <Text style={styles.inputUnit}>{s.unit}</Text>}
          </View>
        )}

        {s.hint && <Text style={styles.onboardHint}>{s.hint}</Text>}
      </Animated.View>

      <View style={styles.onboardFooter}>
        <TouchableOpacity style={styles.primaryBtn} onPress={next}>
          <Text style={styles.primaryBtnText}>
            {step === steps.length - 1 ? 'Get Started 🚀' : 'Continue →'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
//  SCREEN 2 — DASHBOARD
// ─────────────────────────────────────────────────────────────────────────────
const DashboardScreen = ({ user }) => {
  const ringAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(ringAnim, { toValue: 1, duration: 1200, useNativeDriver: false }).start();
  }, []);

  const calorieGoal = 2000;
  const calorieToday = 1340;
  const pct = calorieToday / calorieGoal;

  return (
    <ScrollView style={styles.screenScroll} showsVerticalScrollIndicator={false}>
      {/* Greeting */}
      <View style={styles.dashGreet}>
        <View>
          <Text style={styles.greeting}>Good morning,</Text>
          <Text style={styles.greetName}>{user?.name || 'Arjun'} 👋</Text>
        </View>
        <TouchableOpacity style={styles.avatarBtn}>
          <Text style={styles.avatarText}>A</Text>
        </TouchableOpacity>
      </View>

      {/* Calorie Ring Card */}
      <GlowCard style={styles.ringCard}>
        <View style={styles.ringCardInner}>
          <View style={styles.ringWrap}>
            <View style={styles.ringOuter}>
              <View style={[styles.ringInner, { borderColor: C.accent }]}>
                <Text style={styles.ringValue}>{calorieToday}</Text>
                <Text style={styles.ringLabel}>kcal eaten</Text>
              </View>
            </View>
            <View style={[styles.ringArc, { width: 120, height: 120 }]} />
          </View>
          <View style={styles.ringStats}>
            <View style={styles.ringStatRow}>
              <Text style={[styles.ringStatDot, { color: C.green }]}>●</Text>
              <Text style={styles.ringStatLabel}>Remaining</Text>
              <Text style={[styles.ringStatVal, { color: C.green }]}>{calorieGoal - calorieToday}</Text>
            </View>
            <View style={styles.ringStatRow}>
              <Text style={[styles.ringStatDot, { color: C.orange }]}>●</Text>
              <Text style={styles.ringStatLabel}>Burned</Text>
              <Text style={[styles.ringStatVal, { color: C.orange }]}>320</Text>
            </View>
            <View style={styles.ringStatRow}>
              <Text style={[styles.ringStatDot, { color: C.pink }]}>●</Text>
              <Text style={styles.ringStatLabel}>Goal</Text>
              <Text style={[styles.ringStatVal, { color: C.pink }]}>{calorieGoal}</Text>
            </View>
          </View>
        </View>
        {/* Macro bars */}
        <View style={styles.macroRow}>
          {[
            { label: 'Protein', val: 68, max: 100, color: C.accent },
            { label: 'Carbs', val: 145, max: 220, color: C.orange },
            { label: 'Fat', val: 38, max: 60, color: C.pink },
          ].map(m => (
            <View key={m.label} style={styles.macroItem}>
              <Text style={styles.macroLabel}>{m.label}</Text>
              <View style={styles.macroBar}>
                <View style={[styles.macroFill, { width: `${(m.val / m.max) * 100}%`, backgroundColor: m.color }]} />
              </View>
              <Text style={[styles.macroVal, { color: m.color }]}>{m.val}g</Text>
            </View>
          ))}
        </View>
      </GlowCard>

      {/* Quick Stats */}
      <Text style={styles.sectionTitle}>Today's Activity</Text>
      <View style={styles.statsGrid}>
        <StatBox label="Steps" value="9,240" unit="/ 10k" color={C.green} icon="👟" />
        <StatBox label="Water" value="6" unit="glasses" color={C.accent} icon="💧" />
        <StatBox label="Weight" value="86.5" unit="kg" color={C.orange} icon="⚖️" />
        <StatBox label="Sleep" value="7.5" unit="hrs" color={C.pink} icon="🌙" />
      </View>

      {/* Today's meals */}
      <SectionHeader title="Today's Meals" sub="1340 / 2000 kcal" />
      {[
        { meal: 'Breakfast', food: 'Oats + banana', kcal: 380, time: '8:00 AM', color: C.orange },
        { meal: 'Lunch', food: 'Rice, Dal, Paneer', kcal: 520, time: '1:00 PM', color: C.green },
        { meal: 'Snack', food: 'Almonds + green tea', kcal: 140, time: '4:30 PM', color: C.accent },
      ].map((item, i) => (
        <GlowCard key={i} style={styles.mealRow} glow={item.color}>
          <View style={[styles.mealDot, { backgroundColor: item.color }]} />
          <View style={styles.mealInfo}>
            <Text style={styles.mealName}>{item.meal}</Text>
            <Text style={styles.mealFood}>{item.food}</Text>
          </View>
          <View style={styles.mealRight}>
            <Text style={[styles.mealKcal, { color: item.color }]}>{item.kcal}</Text>
            <Text style={styles.mealKcalUnit}>kcal</Text>
            <Text style={styles.mealTime}>{item.time}</Text>
          </View>
        </GlowCard>
      ))}

      {/* Workout Summary */}
      <SectionHeader title="Workout" sub="Day 3 of 7 — Strength" />
      <GlowCard style={styles.workoutBanner} glow={C.accent}>
        <View style={styles.workoutBannerInner}>
          <Text style={styles.workoutBannerIcon}>🏋️</Text>
          <View>
            <Text style={styles.workoutBannerTitle}>Upper Body Strength</Text>
            <Text style={styles.workoutBannerSub}>4 exercises · 35 min · 320 kcal</Text>
          </View>
        </View>
        <View style={styles.workoutProgress}>
          <View style={styles.workoutProgressTrack}>
            <View style={[styles.workoutProgressFill, { width: '60%' }]} />
          </View>
          <Text style={styles.workoutProgressText}>3/5 done</Text>
        </View>
      </GlowCard>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
//  SCREEN 3 — MEAL LOGGER
// ─────────────────────────────────────────────────────────────────────────────
const MealScreen = () => {
  const [input, setInput] = useState('');
  const [meals, setMeals] = useState([
    { id: 1, food: 'Rice 1 bowl, Dal 1 bowl, Paneer 100g', calories: 520, protein: 22, carbs: 70, fat: 10, time: '1:00 PM' },
    { id: 2, food: 'Oats with milk and banana', calories: 380, protein: 12, carbs: 68, fat: 7, time: '8:00 AM' },
  ]);
  const [loading, setLoading] = useState(false);

  const addMeal = () => {
    if (!input.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const newMeal = {
        id: Date.now(),
        food: input,
        calories: Math.floor(Math.random() * 300 + 200),
        protein: Math.floor(Math.random() * 20 + 8),
        carbs: Math.floor(Math.random() * 50 + 30),
        fat: Math.floor(Math.random() * 15 + 5),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMeals([newMeal, ...meals]);
      setInput('');
      setLoading(false);
    }, 1200);
  };

  const total = meals.reduce((a, m) => a + m.calories, 0);

  return (
    <ScrollView style={styles.screenScroll} showsVerticalScrollIndicator={false}>
      <SectionHeader title="Meal Logger" sub="AI-powered calorie tracking" />

      {/* Input Card */}
      <GlowCard style={styles.inputCard}>
        <Text style={styles.inputCardLabel}>What did you eat?</Text>
        <TextInput
          style={styles.mealInput}
          value={input}
          onChangeText={setInput}
          placeholder="e.g. Rice 1 bowl, dal, paneer 100g..."
          placeholderTextColor={C.textMuted}
          multiline
        />
        <TouchableOpacity style={[styles.primaryBtn, loading && styles.primaryBtnLoading]} onPress={addMeal}>
          <Text style={styles.primaryBtnText}>{loading ? '✨ Analysing...' : '⚡ Log with AI'}</Text>
        </TouchableOpacity>
      </GlowCard>

      {/* Daily total */}
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Today's Total</Text>
        <Text style={styles.totalValue}>{total} <Text style={styles.totalUnit}>kcal</Text></Text>
      </View>

      {/* Meals */}
      {meals.map(meal => (
        <GlowCard key={meal.id} style={styles.mealCard}>
          <View style={styles.mealCardHeader}>
            <Text style={styles.mealCardFood}>{meal.food}</Text>
            <Text style={styles.mealCardTime}>{meal.time}</Text>
          </View>
          <Text style={[styles.mealCardCal, { color: C.orange }]}>{meal.calories} kcal</Text>
          <View style={styles.mealMacros}>
            <View style={styles.mealMacroItem}>
              <Text style={[styles.mealMacroVal, { color: C.accent }]}>{meal.protein}g</Text>
              <Text style={styles.mealMacroLabel}>Protein</Text>
            </View>
            <View style={styles.mealMacroDivider} />
            <View style={styles.mealMacroItem}>
              <Text style={[styles.mealMacroVal, { color: C.orange }]}>{meal.carbs}g</Text>
              <Text style={styles.mealMacroLabel}>Carbs</Text>
            </View>
            <View style={styles.mealMacroDivider} />
            <View style={styles.mealMacroItem}>
              <Text style={[styles.mealMacroVal, { color: C.pink }]}>{meal.fat}g</Text>
              <Text style={styles.mealMacroLabel}>Fat</Text>
            </View>
          </View>
        </GlowCard>
      ))}
      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
//  SCREEN 4 — WORKOUT
// ─────────────────────────────────────────────────────────────────────────────
const WorkoutScreen = () => {
  const [completed, setCompleted] = useState({});
  const workouts = [
    { id: 1, name: '30 min Walk', sets: null, reps: null, duration: '30 min', kcal: 150, icon: '🚶', color: C.green },
    { id: 2, name: 'Squats', sets: 3, reps: 15, duration: null, kcal: 60, icon: '🏋️', color: C.accent },
    { id: 3, name: 'Push-ups', sets: 3, reps: 10, duration: null, kcal: 40, icon: '💪', color: C.orange },
    { id: 4, name: 'Plank', sets: 3, reps: null, duration: '30 sec', kcal: 20, icon: '🧘', color: C.pink },
    { id: 5, name: 'Lunges', sets: 3, reps: 12, duration: null, kcal: 55, icon: '🦵', color: C.accent },
  ];

  const doneCount = Object.values(completed).filter(Boolean).length;
  const totalKcal = workouts.filter(w => completed[w.id]).reduce((a, w) => a + w.kcal, 0);

  return (
    <ScrollView style={styles.screenScroll} showsVerticalScrollIndicator={false}>
      <SectionHeader title="Workout Plan" sub="Day 3 · Upper Body + Cardio" />

      {/* Progress banner */}
      <GlowCard style={styles.workoutProgressCard}>
        <View style={styles.wProgressRow}>
          <View>
            <Text style={styles.wProgressTitle}>{doneCount}/{workouts.length} Exercises</Text>
            <Text style={styles.wProgressSub}>{totalKcal} kcal burned</Text>
          </View>
          <View style={styles.wProgressCircle}>
            <Text style={styles.wProgressPct}>{Math.round((doneCount / workouts.length) * 100)}%</Text>
          </View>
        </View>
        <View style={styles.wProgressTrack}>
          <View style={[styles.wProgressFill, { width: `${(doneCount / workouts.length) * 100}%` }]} />
        </View>
      </GlowCard>

      {/* Exercises */}
      {workouts.map(w => (
        <TouchableOpacity key={w.id} onPress={() => setCompleted(c => ({ ...c, [w.id]: !c[w.id] }))}>
          <GlowCard style={[styles.exerciseCard, completed[w.id] && styles.exerciseCardDone]} glow={completed[w.id] ? C.green : w.color}>
            <View style={[styles.exerciseIcon, { backgroundColor: w.color + '22' }]}>
              <Text style={styles.exerciseIconText}>{w.icon}</Text>
            </View>
            <View style={styles.exerciseInfo}>
              <Text style={[styles.exerciseName, completed[w.id] && styles.exerciseNameDone]}>{w.name}</Text>
              <Text style={styles.exerciseSub}>
                {w.sets ? `${w.sets} sets × ` : ''}{w.reps ? `${w.reps} reps` : ''}{w.duration || ''} · {w.kcal} kcal
              </Text>
            </View>
            <View style={[styles.checkCircle, completed[w.id] && styles.checkCircleDone]}>
              {completed[w.id] && <Text style={styles.checkMark}>✓</Text>}
            </View>
          </GlowCard>
        </TouchableOpacity>
      ))}

      {doneCount === workouts.length && (
        <GlowCard style={styles.completeBanner} glow={C.green}>
          <Text style={styles.completeBannerText}>🎉 Workout Complete! Great job!</Text>
          <Text style={styles.completeBannerSub}>You burned {workouts.reduce((a, w) => a + w.kcal, 0)} kcal today</Text>
        </GlowCard>
      )}
      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
//  SCREEN 5 — PROGRESS
// ─────────────────────────────────────────────────────────────────────────────
const ProgressScreen = () => {
  const weightData = [88, 87.5, 87.2, 86.8, 86.5, 86.2, 85.9];
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const chartH = 120;
  const min = Math.min(...weightData) - 0.5;
  const max = Math.max(...weightData) + 0.5;
  const range = max - min;

  return (
    <ScrollView style={styles.screenScroll} showsVerticalScrollIndicator={false}>
      <SectionHeader title="Progress" sub="Last 7 days overview" />

      {/* Weight chart */}
      <GlowCard style={styles.chartCard}>
        <Text style={styles.chartTitle}>Weight Trend</Text>
        <Text style={styles.chartSubtitle}>-2.1 kg this month 🔥</Text>
        <View style={styles.chartArea}>
          {weightData.map((val, i) => {
            const barH = ((val - min) / range) * chartH;
            const dotY = chartH - barH;
            return (
              <View key={i} style={styles.chartBarWrap}>
                <View style={[styles.chartBar, { height: barH + 20, backgroundColor: C.accent + '33' }]}>
                  <View style={[styles.chartDot, { backgroundColor: i === weightData.length - 1 ? C.green : C.accent }]} />
                </View>
                <Text style={styles.chartBarVal}>{val}</Text>
                <Text style={styles.chartBarLabel}>{labels[i]}</Text>
              </View>
            );
          })}
        </View>
      </GlowCard>

      {/* Weekly stats */}
      <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Weekly Summary</Text>
      <View style={styles.statsGrid}>
        <StatBox label="Avg Calories" value="1,890" unit="kcal/day" color={C.orange} icon="🔥" />
        <StatBox label="Workouts" value="5" unit="/ 7 days" color={C.green} icon="💪" />
        <StatBox label="Deficit" value="610" unit="kcal avg" color={C.accent} icon="📉" />
        <StatBox label="Steps Avg" value="8.4k" unit="/ day" color={C.pink} icon="👟" />
      </View>

      {/* Calorie trend */}
      <GlowCard style={styles.chartCard}>
        <Text style={styles.chartTitle}>Calorie Deficit</Text>
        <Text style={styles.chartSubtitle}>Weekly calorie balance</Text>
        <View style={styles.deficitRow}>
          {[610, 480, 720, 550, 680, 600, 530].map((v, i) => (
            <View key={i} style={styles.deficitBarWrap}>
              <View style={[styles.deficitBar, { height: v / 8, backgroundColor: v > 600 ? C.green : C.accent }]} />
              <Text style={styles.chartBarLabel}>{labels[i]}</Text>
            </View>
          ))}
        </View>
      </GlowCard>

      {/* Achievements */}
      <SectionHeader title="Achievements" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.badgeScroll}>
        {[
          { icon: '🔥', label: '7-Day Streak', color: C.orange },
          { icon: '💪', label: '10 Workouts', color: C.accent },
          { icon: '🥗', label: 'Macro Master', color: C.green },
          { icon: '⚖️', label: '2kg Lost', color: C.pink },
          { icon: '👟', label: '50k Steps', color: C.accent },
        ].map((b, i) => (
          <GlowCard key={i} style={styles.badgeCard} glow={b.color}>
            <Text style={styles.badgeIcon}>{b.icon}</Text>
            <Text style={[styles.badgeLabel, { color: b.color }]}>{b.label}</Text>
          </GlowCard>
        ))}
      </ScrollView>
      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
//  SCREEN 6 — AI CHAT
// ─────────────────────────────────────────────────────────────────────────────
const ChatScreen = () => {
  const [messages, setMessages] = useState([
    { id: 1, role: 'ai', text: 'Hey! I\'m your FitAI coach 🤖\nHow can I help you today?' },
    { id: 2, role: 'user', text: 'How many calories should I eat?' },
    {
      id: 3, role: 'ai',
      text: 'Based on your profile:\n\n🎯 Target: 2,000 kcal/day\n💪 Protein: 100g\n🍚 Carbs: 220g\n🥑 Fat: 65g\n\nYou\'re at a 500 kcal deficit which is ideal for healthy weight loss!'
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  const quickReplies = ['What should I eat?', 'Best exercises for me?', 'How\'s my progress?', 'Suggest a meal plan'];

  const replies = {
    default: '💡 Great question! Based on your current stats, I recommend focusing on high-protein meals and staying consistent with your workout routine.\n\n🔥 Keep up the streak!',
    'What should I eat?': '🥗 For today, I recommend:\n\nBreakfast: Oats + eggs + berries (420 kcal)\nLunch: Rice + dal + chicken (580 kcal)\nSnack: Greek yogurt + nuts (200 kcal)\nDinner: Paneer + salad + roti (560 kcal)\n\nTotal: ~1760 kcal ✅',
    'Best exercises for me?': '💪 Based on your goal (Lose Weight):\n\n1. 30 min brisk walk – 150 kcal\n2. HIIT circuit – 250 kcal\n3. Strength training – 200 kcal\n\nAim for 4-5 days/week for best results 🔥',
    "How's my progress?": '📊 Your progress this week:\n\n⚖️ Weight: 88 → 86.5 kg (-1.5 kg)\n🔥 Avg deficit: 610 kcal/day\n💪 Workouts: 5/7 days\n\nYou\'re on track to hit your goal in ~8 weeks! 🎯',
    'Suggest a meal plan': '📋 7-Day Meal Plan:\n\nProtein-forward, ~2000 kcal/day\n\n🌅 Breakfast: Eggs/Oats/Smoothie\n☀️ Lunch: Dal-rice/Roti-sabzi\n🌙 Dinner: Light protein + salad\n\nWant the full detailed plan? 📄',
  };

  const sendMessage = (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    const userMsg = { id: Date.now(), role: 'user', text: msg };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const aiReply = { id: Date.now() + 1, role: 'ai', text: replies[msg] || replies.default };
      setMessages(prev => [...prev, aiReply]);
      setTyping(false);
    }, 1000);
  };

  return (
    <KeyboardAvoidingView style={styles.chatScreen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.chatHeader}>
        <View style={styles.chatAvatarWrap}>
          <Text style={styles.chatAvatar}>🤖</Text>
          <View style={styles.chatOnlineDot} />
        </View>
        <View>
          <Text style={styles.chatName}>FitAI Coach</Text>
          <Text style={styles.chatStatus}>Online · Powered by AI</Text>
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.chatMessages}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd()}
        showsVerticalScrollIndicator={false}
      >
        {messages.map(m => (
          <View key={m.id} style={[styles.msgWrap, m.role === 'user' ? styles.msgWrapUser : styles.msgWrapAI]}>
            <View style={[styles.msgBubble, m.role === 'user' ? styles.msgBubbleUser : styles.msgBubbleAI]}>
              <Text style={[styles.msgText, m.role === 'user' ? styles.msgTextUser : styles.msgTextAI]}>{m.text}</Text>
            </View>
          </View>
        ))}
        {typing && (
          <View style={[styles.msgWrap, styles.msgWrapAI]}>
            <View style={styles.msgBubbleAI}>
              <Text style={styles.typingDots}>●  ●  ●</Text>
            </View>
          </View>
        )}
        <View style={{ height: 16 }} />
      </ScrollView>

      {/* Quick replies */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickReplies}>
        {quickReplies.map(q => (
          <TouchableOpacity key={q} style={styles.quickBtn} onPress={() => sendMessage(q)}>
            <Text style={styles.quickBtnText}>{q}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.chatInputRow}>
        <TextInput
          style={styles.chatInput}
          value={input}
          onChangeText={setInput}
          placeholder="Ask your AI coach..."
          placeholderTextColor={C.textMuted}
          onSubmitEditing={() => sendMessage()}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={() => sendMessage()}>
          <Text style={styles.sendBtnText}>↑</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
//  TAB BAR
// ─────────────────────────────────────────────────────────────────────────────
const TabBar = ({ active, onPress }) => {
  const tabs = [
    { id: 'dashboard', icon: '🏠', label: 'Home' },
    { id: 'meals', icon: '🥗', label: 'Meals' },
    { id: 'workout', icon: '💪', label: 'Workout' },
    { id: 'progress', icon: '📊', label: 'Progress' },
    { id: 'chat', icon: '🤖', label: 'AI Coach' },
  ];

  return (
    <View style={styles.tabBar}>
      {tabs.map(t => (
        <TouchableOpacity key={t.id} style={styles.tabItem} onPress={() => onPress(t.id)}>
          <Text style={[styles.tabIcon, active === t.id && styles.tabIconActive]}>{t.icon}</Text>
          <Text style={[styles.tabLabel, active === t.id && styles.tabLabelActive]}>{t.label}</Text>
          {active === t.id && <View style={styles.tabActiveDot} />}
        </TouchableOpacity>
      ))}
    </View>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
//  ROOT APP
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [onboarded, setOnboarded] = useState(false);
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('dashboard');

  if (!onboarded) {
    return (
      <OnboardingScreen
        onComplete={(data) => { setUser(data); setOnboarded(true); }}
      />
    );
  }

  const renderScreen = () => {
    switch (tab) {
      case 'dashboard': return <DashboardScreen user={user} />;
      case 'meals':     return <MealScreen />;
      case 'workout':   return <WorkoutScreen />;
      case 'progress':  return <ProgressScreen />;
      case 'chat':      return <ChatScreen />;
      default:          return <DashboardScreen user={user} />;
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <SafeAreaView style={styles.root}>
        <View style={{ flex: 1 }}>
          {renderScreen()}
        </View>
        <TabBar active={tab} onPress={setTab} />
      </SafeAreaView>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  screen: { flex: 1, backgroundColor: C.bg, paddingHorizontal: 16 },
  screenScroll: { flex: 1, backgroundColor: C.bg, paddingHorizontal: 16 },

  // Glow Card
  glowCard: {
    backgroundColor: C.card, borderRadius: 16, padding: 16,
    marginBottom: 12, borderWidth: 1, borderColor: C.border,
    shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },

  // Pill
  pill: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3, borderWidth: 1 },
  pillText: { fontSize: 11, fontWeight: '600' },

  // Stat box
  statBox: { width: (width - 48) / 2, alignItems: 'center', paddingVertical: 18 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 8 },
  statIcon: { fontSize: 22, marginBottom: 4 },
  statValue: { fontSize: 20, fontWeight: '700' },
  statUnit: { fontSize: 11, color: C.textMuted, marginTop: 1 },
  statLabel: { fontSize: 11, color: C.textSec, marginTop: 2 },

  // Section
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, marginBottom: 10 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: C.textPrimary, marginTop: 20, marginBottom: 10 },
  sectionSub: { fontSize: 12, color: C.textSec },

  // Onboarding
  onboardHeader: { paddingTop: 24, paddingHorizontal: 16, paddingBottom: 12 },
  logo: { fontSize: 20, fontWeight: '800', color: C.accent, marginBottom: 16 },
  progressBar: { height: 4, backgroundColor: C.border, borderRadius: 2, marginBottom: 8 },
  progressFill: { height: 4, backgroundColor: C.accent, borderRadius: 2 },
  stepCount: { fontSize: 12, color: C.textMuted, textAlign: 'right' },
  onboardBody: { flex: 1, paddingHorizontal: 16, paddingTop: 40 },
  onboardTitle: { fontSize: 28, fontWeight: '800', color: C.textPrimary, marginBottom: 32, lineHeight: 36 },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  bigInput: {
    flex: 1, fontSize: 40, fontWeight: '700', color: C.textPrimary,
    borderBottomWidth: 2, borderBottomColor: C.accent,
    paddingBottom: 8, marginBottom: 16,
  },
  inputUnit: { fontSize: 20, color: C.textSec, marginLeft: 8, marginBottom: 8 },
  onboardHint: { fontSize: 13, color: C.textMuted, marginTop: 8 },
  optionGrid: { gap: 12 },
  optionBtn: {
    padding: 16, borderRadius: 14, borderWidth: 1.5,
    borderColor: C.border, backgroundColor: C.card,
  },
  optionBtnActive: { borderColor: C.accent, backgroundColor: C.accentSoft },
  optionText: { fontSize: 16, color: C.textSec, fontWeight: '600' },
  optionTextActive: { color: C.accent },
  onboardFooter: { padding: 24 },

  // Buttons
  primaryBtn: {
    backgroundColor: C.accent, borderRadius: 14, paddingVertical: 16,
    alignItems: 'center', marginTop: 8,
  },
  primaryBtnLoading: { opacity: 0.7 },
  primaryBtnText: { color: C.white, fontSize: 16, fontWeight: '700' },

  // Dashboard
  dashGreet: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 20, marginBottom: 16 },
  greeting: { fontSize: 14, color: C.textSec },
  greetName: { fontSize: 22, fontWeight: '800', color: C.textPrimary },
  avatarBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.accentSoft, borderWidth: 2, borderColor: C.accent, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: C.accent, fontWeight: '700', fontSize: 18 },

  // Ring card
  ringCard: { marginBottom: 16 },
  ringCardInner: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  ringWrap: { position: 'relative', width: 110, height: 110, justifyContent: 'center', alignItems: 'center' },
  ringOuter: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: C.accentSoft, justifyContent: 'center', alignItems: 'center' },
  ringInner: { width: 84, height: 84, borderRadius: 42, borderWidth: 3, justifyContent: 'center', alignItems: 'center' },
  ringArc: { position: 'absolute', borderRadius: 60 },
  ringValue: { fontSize: 20, fontWeight: '800', color: C.textPrimary },
  ringLabel: { fontSize: 9, color: C.textMuted, textAlign: 'center' },
  ringStats: { flex: 1, paddingLeft: 20, gap: 8 },
  ringStatRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  ringStatDot: { fontSize: 10 },
  ringStatLabel: { flex: 1, fontSize: 13, color: C.textSec },
  ringStatVal: { fontSize: 14, fontWeight: '700' },

  // Macro bars
  macroRow: { gap: 10 },
  macroItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  macroLabel: { width: 50, fontSize: 12, color: C.textSec },
  macroBar: { flex: 1, height: 6, backgroundColor: C.border, borderRadius: 3 },
  macroFill: { height: 6, borderRadius: 3 },
  macroVal: { width: 36, fontSize: 12, fontWeight: '600', textAlign: 'right' },

  // Meal rows
  mealRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  mealDot: { width: 10, height: 10, borderRadius: 5, marginRight: 12 },
  mealInfo: { flex: 1 },
  mealName: { fontSize: 12, color: C.textMuted, fontWeight: '600' },
  mealFood: { fontSize: 14, color: C.textPrimary, fontWeight: '500', marginTop: 2 },
  mealRight: { alignItems: 'flex-end' },
  mealKcal: { fontSize: 18, fontWeight: '700' },
  mealKcalUnit: { fontSize: 10, color: C.textMuted },
  mealTime: { fontSize: 11, color: C.textMuted, marginTop: 2 },

  // Workout banner
  workoutBanner: {},
  workoutBannerInner: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 12 },
  workoutBannerIcon: { fontSize: 32 },
  workoutBannerTitle: { fontSize: 16, fontWeight: '700', color: C.textPrimary },
  workoutBannerSub: { fontSize: 12, color: C.textSec, marginTop: 2 },
  workoutProgress: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  workoutProgressTrack: { flex: 1, height: 6, backgroundColor: C.border, borderRadius: 3 },
  workoutProgressFill: { height: 6, backgroundColor: C.accent, borderRadius: 3 },
  workoutProgressText: { fontSize: 12, color: C.textSec },

  // Meal screen
  inputCard: { marginTop: 8 },
  inputCardLabel: { fontSize: 13, color: C.textSec, marginBottom: 8 },
  mealInput: {
    color: C.textPrimary, fontSize: 15, borderWidth: 1, borderColor: C.border,
    borderRadius: 10, padding: 12, marginBottom: 12, minHeight: 60,
    backgroundColor: C.surface,
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  totalLabel: { fontSize: 14, color: C.textSec },
  totalValue: { fontSize: 24, fontWeight: '800', color: C.textPrimary },
  totalUnit: { fontSize: 14, color: C.textMuted },
  mealCard: {},
  mealCardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  mealCardFood: { flex: 1, fontSize: 14, color: C.textPrimary, fontWeight: '600' },
  mealCardTime: { fontSize: 11, color: C.textMuted },
  mealCardCal: { fontSize: 20, fontWeight: '700', marginBottom: 10 },
  mealMacros: { flexDirection: 'row', alignItems: 'center' },
  mealMacroItem: { flex: 1, alignItems: 'center' },
  mealMacroDivider: { width: 1, height: 28, backgroundColor: C.border },
  mealMacroVal: { fontSize: 16, fontWeight: '700' },
  mealMacroLabel: { fontSize: 10, color: C.textMuted, marginTop: 2 },

  // Workout screen
  workoutProgressCard: { marginBottom: 16 },
  wProgressRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  wProgressTitle: { fontSize: 18, fontWeight: '700', color: C.textPrimary },
  wProgressSub: { fontSize: 13, color: C.textSec, marginTop: 2 },
  wProgressCircle: { width: 60, height: 60, borderRadius: 30, borderWidth: 3, borderColor: C.accent, justifyContent: 'center', alignItems: 'center' },
  wProgressPct: { fontSize: 16, fontWeight: '800', color: C.accent },
  wProgressTrack: { height: 6, backgroundColor: C.border, borderRadius: 3 },
  wProgressFill: { height: 6, backgroundColor: C.accent, borderRadius: 3 },
  exerciseCard: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  exerciseCardDone: { borderColor: C.green + '55', backgroundColor: C.green + '08' },
  exerciseIcon: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  exerciseIconText: { fontSize: 22 },
  exerciseInfo: { flex: 1 },
  exerciseName: { fontSize: 15, fontWeight: '600', color: C.textPrimary },
  exerciseNameDone: { textDecorationLine: 'line-through', color: C.textMuted },
  exerciseSub: { fontSize: 12, color: C.textSec, marginTop: 2 },
  checkCircle: { width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: C.border, justifyContent: 'center', alignItems: 'center' },
  checkCircleDone: { borderColor: C.green, backgroundColor: C.green },
  checkMark: { color: C.bg, fontWeight: '800', fontSize: 14 },
  completeBanner: { borderColor: C.green + '55', backgroundColor: C.green + '11', alignItems: 'center', paddingVertical: 20 },
  completeBannerText: { fontSize: 18, fontWeight: '700', color: C.green },
  completeBannerSub: { fontSize: 13, color: C.textSec, marginTop: 4 },

  // Progress screen
  chartCard: { marginTop: 4 },
  chartTitle: { fontSize: 16, fontWeight: '700', color: C.textPrimary, marginBottom: 2 },
  chartSubtitle: { fontSize: 12, color: C.textSec, marginBottom: 16 },
  chartArea: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 140 },
  chartBarWrap: { flex: 1, alignItems: 'center' },
  chartBar: { width: 28, borderRadius: 8, justifyContent: 'flex-start', alignItems: 'center', paddingTop: 4 },
  chartDot: { width: 8, height: 8, borderRadius: 4 },
  chartBarVal: { fontSize: 9, color: C.textSec, marginTop: 4 },
  chartBarLabel: { fontSize: 9, color: C.textMuted, marginTop: 2 },
  deficitRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 100 },
  deficitBarWrap: { flex: 1, alignItems: 'center' },
  deficitBar: { width: 28, borderRadius: 6 },
  badgeScroll: { marginBottom: 8 },
  badgeCard: { width: 90, alignItems: 'center', marginRight: 8, paddingVertical: 18 },
  badgeIcon: { fontSize: 28, marginBottom: 8 },
  badgeLabel: { fontSize: 11, fontWeight: '600', textAlign: 'center' },

  // Chat
  chatScreen: { flex: 1, backgroundColor: C.bg },
  chatHeader: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    padding: 16, borderBottomWidth: 1, borderBottomColor: C.border,
    backgroundColor: C.surface,
  },
  chatAvatarWrap: { position: 'relative' },
  chatAvatar: { fontSize: 32, width: 48, height: 48, textAlign: 'center', lineHeight: 48 },
  chatOnlineDot: { position: 'absolute', bottom: 2, right: 2, width: 10, height: 10, borderRadius: 5, backgroundColor: C.green, borderWidth: 2, borderColor: C.surface },
  chatName: { fontSize: 16, fontWeight: '700', color: C.textPrimary },
  chatStatus: { fontSize: 12, color: C.green, marginTop: 1 },
  chatMessages: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  msgWrap: { marginBottom: 12 },
  msgWrapUser: { alignItems: 'flex-end' },
  msgWrapAI: { alignItems: 'flex-start' },
  msgBubble: { maxWidth: '80%', borderRadius: 18, padding: 14 },
  msgBubbleUser: { backgroundColor: C.accent, borderBottomRightRadius: 4 },
  msgBubbleAI: { backgroundColor: C.card, borderWidth: 1, borderColor: C.border, borderBottomLeftRadius: 4 },
  msgText: { fontSize: 14, lineHeight: 20 },
  msgTextUser: { color: C.white },
  msgTextAI: { color: C.textPrimary },
  typingDots: { color: C.textMuted, fontSize: 12, letterSpacing: 4 },
  quickReplies: { paddingHorizontal: 12, paddingVertical: 8, maxHeight: 50 },
  quickBtn: { borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1, borderColor: C.accent + '66', backgroundColor: C.accentSoft, marginRight: 8 },
  quickBtnText: { fontSize: 12, color: C.accent, fontWeight: '600' },
  chatInputRow: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10, borderTopWidth: 1, borderTopColor: C.border, backgroundColor: C.surface },
  chatInput: { flex: 1, backgroundColor: C.card, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10, color: C.textPrimary, fontSize: 14, borderWidth: 1, borderColor: C.border },
  sendBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: C.accent, justifyContent: 'center', alignItems: 'center' },
  sendBtnText: { color: C.white, fontSize: 18, fontWeight: '700' },

  // Tab bar
  tabBar: {
    flexDirection: 'row', backgroundColor: C.surface,
    borderTopWidth: 1, borderTopColor: C.border,
    paddingBottom: Platform.OS === 'ios' ? 16 : 6, paddingTop: 8,
    elevation: 20,
  },
  tabItem: { flex: 1, alignItems: 'center', gap: 3 },
  tabIcon: { fontSize: 20, opacity: 0.4 },
  tabIconActive: { opacity: 1 },
  tabLabel: { fontSize: 9, color: C.textMuted, fontWeight: '500' },
  tabLabelActive: { color: C.accent, fontWeight: '700' },
  tabActiveDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: C.accent, marginTop: 1 },
});
