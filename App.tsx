// App.tsx
// Root component — owns all user state and wires up CRUD operations.

import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { initialUsers, User } from './data/users';
import { UserFormData } from './components/UserForm';
import UserCard from './components/UserCard';
import UserForm from './components/UserForm';

export default function App(): React.JSX.Element {
  // ─────────────────────────────────────────
  //  STATE
  // ─────────────────────────────────────────

  const [users, setUsers] = useState<User[]>(initialUsers);
  const [isFormVisible, setFormVisible] = useState<boolean>(false);

  // null = CREATE mode  |  User object = EDIT mode
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // ─────────────────────────────────────────
  //  CRUD HANDLERS
  // ─────────────────────────────────────────

  // CREATE — append a new user with a timestamp-based id
  const handleAddUser = (formData: UserFormData): void => {
    const newUser: User = {
      id: Date.now().toString(),
      ...formData,
    };
    setUsers((prev) => [...prev, newUser]);
    closeForm();
  };

  // UPDATE — replace the matching user immutably
  const handleUpdateUser = (formData: UserFormData): void => {
    setUsers((prev) =>
      prev.map((u) => (u.id === editingUser!.id ? { ...u, ...formData } : u))
    );
    closeForm();
  };

  // DELETE — filter out the user with the given id
  const handleDeleteUser = (userId: string): void => {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  };

  // ─────────────────────────────────────────
  //  FORM ORCHESTRATION
  // ─────────────────────────────────────────

  const openAddForm = (): void => {
    setEditingUser(null);
    setFormVisible(true);
  };

  const openEditForm = (user: User): void => {
    setEditingUser(user);
    setFormVisible(true);
  };

  const closeForm = (): void => {
    setEditingUser(null);
    setFormVisible(false);
  };

  const handleFormSubmit = (formData: UserFormData): void => {
    if (editingUser) {
      handleUpdateUser(formData);
    } else {
      handleAddUser(formData);
    }
  };

  // ─────────────────────────────────────────
  //  RENDER
  // ─────────────────────────────────────────

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" backgroundColor="#F7F9FC" translucent={false} />

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Team Directory</Text>
            <Text style={styles.headerSubtitle}>
              {users.length} {users.length === 1 ? 'member' : 'members'}
            </Text>
          </View>

          <TouchableOpacity style={styles.addBtn} onPress={openAddForm}>
            <Text style={styles.addBtnText}>+ Add User</Text>
          </TouchableOpacity>
        </View>

        {/* Scrollable user list — READ */}
        <ScrollView
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {users.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>👥</Text>
              <Text style={styles.emptyTitle}>No members yet</Text>
              <Text style={styles.emptyHint}>Tap "+ Add User" to get started</Text>
            </View>
          ) : (
            users.map((user: User) => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={openEditForm}
                onDelete={handleDeleteUser}
              />
            ))
          )}
        </ScrollView>

        {/* Add / Edit modal — CREATE & UPDATE */}
        <UserForm
          visible={isFormVisible}
          onClose={closeForm}
          onSubmit={handleFormSubmit}
          editingUser={editingUser}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
    backgroundColor: '#F7F9FC',
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1A1A2E',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#999',
    marginTop: 2,
  },
  addBtn: {
    backgroundColor: '#4A90D9',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    shadowColor: '#4A90D9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 5,
    elevation: 4,
  },
  addBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  listContent: {
    paddingTop: 12,
    paddingBottom: 40,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 120,
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 6,
  },
  emptyHint: {
    fontSize: 14,
    color: '#AAA',
    textAlign: 'center',
  },
});
