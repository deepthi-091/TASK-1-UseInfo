// components/UserCard.tsx
// Reusable card that displays one user's info plus Edit / Delete actions.

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { User } from '../data/users';

interface UserCardProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (userId: string) => void;
}

// Accent colour per role — Record<string, string> allows any role as key
const ROLE_COLORS: Record<string, string> = {
  'Frontend Developer': '#4A90D9',
  'Backend Engineer':   '#7B68EE',
  'Product Manager':    '#F5A623',
  'UX Designer':        '#E91E8C',
  'DevOps Engineer':    '#50C878',
  'QA Engineer':        '#FF6B6B',
  default:              '#888888',
};

const UserCard: React.FC<UserCardProps> = ({ user, onEdit, onDelete }) => {
  const roleColor: string = ROLE_COLORS[user.role] ?? ROLE_COLORS['default'];

  // Derive two-letter initials from the full name
  const getInitials = (name: string): string =>
    name
      .split(' ')
      .map((w: string) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

  // Show native confirmation alert before deleting
  const handleDelete = (): void => {
    Alert.alert(
      'Delete User',
      `Are you sure you want to remove ${user.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDelete(user.id),
        },
      ]
    );
  };

  return (
    <View style={styles.card}>
      {/* Coloured avatar circle with initials */}
      <View style={[styles.avatar, { backgroundColor: roleColor }]}>
        <Text style={styles.avatarText}>{getInitials(user.name)}</Text>
      </View>

      {/* User details */}
      <View style={styles.info}>
        <Text style={styles.name}>{user.name}</Text>

        <View style={[styles.roleBadge, { backgroundColor: roleColor + '22' }]}>
          <Text style={[styles.roleText, { color: roleColor }]}>{user.role}</Text>
        </View>

        <Text style={styles.email}>{user.email}</Text>
        <Text style={styles.phone}>{user.phone}</Text>
      </View>

      {/* Action buttons */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.editBtn} onPress={() => onEdit(user)}>
          <Text style={styles.editBtnText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Text style={styles.deleteBtnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F2F5',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 4,
  },
  roleBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 5,
  },
  roleText: {
    fontSize: 11,
    fontWeight: '600',
  },
  email: {
    fontSize: 12,
    color: '#555',
    marginBottom: 2,
  },
  phone: {
    fontSize: 12,
    color: '#999',
  },
  actions: {
    alignItems: 'stretch',
    gap: 6,
    marginLeft: 8,
  },
  editBtn: {
    backgroundColor: '#4A90D9',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
    alignItems: 'center',
  },
  editBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  deleteBtn: {
    backgroundColor: '#FEE8E8',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteBtnText: {
    color: '#D32F2F',
    fontSize: 12,
    fontWeight: '700',
  },
});

export default UserCard;
