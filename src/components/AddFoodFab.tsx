import { router } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';

import { hapticTap } from '@/lib/haptics';
import { MEAL_TYPES, mealForTime } from '@/lib/today';
import { useTheme } from '@/theme/ThemeProvider';
import { layout, space } from '@/theme/tokens';

/** Diameter of the floating button. */
export const FAB_SIZE = 56;
/** Gap between the button and the screen edges (right, and the tab bar below). */
export const FAB_MARGIN = layout.screenPadding;
/** Extra scroll space a screen needs so the last card can scroll clear of the button. */
export const FAB_CLEARANCE = FAB_SIZE + FAB_MARGIN + space[2];

/**
 * Floating orange "+" on Today and Calories. Opens Add food with the meal picked from the time
 * of day (see mealForTime). No ripple, fade or bounce, matching the bottom tabs: a light haptic
 * tap is the only feedback.
 */
export function AddFoodFab({ day }: { day: string }) {
  const { colors, scheme } = useTheme();
  // Read the clock at render for the hint and again on press, so a screen left open past a
  // cut-off still opens the right meal.
  const label = MEAL_TYPES.find((m) => m.value === mealForTime())?.label ?? 'Snacks';
  const open = () => {
    hapticTap();
    router.push({ pathname: '/add-food', params: { meal: mealForTime(), day } });
  };
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Add food"
      accessibilityHint={`Adds to ${label}, picked from the time of day`}
      onPress={open}
      style={[
        styles.fab,
        {
          backgroundColor: colors.calories,
          shadowColor: scheme === 'dark' ? '#000000' : colors.calories,
        },
      ]}>
      <Plus size={26} strokeWidth={2.4} color={scheme === 'dark' ? colors.bg : '#FFFFFF'} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: FAB_MARGIN,
    bottom: FAB_MARGIN,
    width: FAB_SIZE,
    height: FAB_SIZE,
    borderRadius: FAB_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
  },
});
