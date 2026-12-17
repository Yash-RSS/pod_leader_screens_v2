import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { colors, typography } from '../../theme/tokens';

function TabLabel({ label, focused }: { label: string; focused: boolean }) {
  return (
    <Text
      style={{
        ...typography.labelSm,
        color: focused ? colors.onAccentSoft : colors.light.muted,
      }}
    >
      {label}
    </Text>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveBackgroundColor: colors.accentSoft,
        tabBarStyle: {
          backgroundColor: colors.light.surfaceCard,
          borderTopColor: colors.light.border,
          height: 64,
          paddingBottom: 8,
          paddingTop: 4,
        },
        tabBarItemStyle: {
          borderRadius: 12,
          marginHorizontal: 4,
          marginVertical: 4,
        },
      }}
    >
      <Tabs.Screen
        name="today"
        options={{
          title: 'Today',
          tabBarIcon: () => <Text>▦</Text>,
          tabBarLabel: ({ focused }) => <TabLabel label="Today" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: 'More',
          tabBarIcon: () => <Text>☰</Text>,
          tabBarLabel: ({ focused }) => <TabLabel label="More" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
