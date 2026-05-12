// App.js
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

// FIX: Use SafeAreaView from react-native-safe-area-context (not react-native).
// The built-in SafeAreaView is deprecated and does NOT handle Android punch-hole
// cameras or notches correctly. SafeAreaProvider + SafeAreaView from the context
// library reads the actual insets from the OS and pads content accordingly.
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { initialUsers } from './data/users';
import UserCard from './components/UserCard';
import UserForm from './components/UserForm';

export default function App() {
  // ─────────────────────────────────────────
  //  STATE
  // ─────────────────────────────────────────

  // The live list of users — initialised from seed data
  const [users, setUsers] = useState(initialUsers);

  // Controls modal visibility
  const [isFormVisible, setFormVisible] = useState(false);

  // null  → form is in CREATE mode
  // user  → form is in EDIT mode (pre-filled with this user's data)
  const [editingUser, setEditingUser] = useState(null);

  // ─────────────────────────────────────────
  //  CRUD HANDLERS
  // ─────────────────────────────────────────

  // CREATE — append a new user with a unique timestamp-based ID
  const handleAddUser = (formData) => {
    const newUser = {
      id: Date.now().toString(),
      ...formData,
    };
    setUsers((prev) => [...prev, newUser]);
    closeForm();
  };

  // UPDATE — replace the edited user inside the array (immutably)
  const handleUpdateUser = (formData) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === editingUser.id ? { ...u, ...formData } : u))
    );
    closeForm();
  };

  // DELETE — filter out the user with the given ID
  const handleDeleteUser = (userId) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  };

  // ─────────────────────────────────────────
  //  FORM ORCHESTRATION
  // ─────────────────────────────────────────

  const openAddForm = () => {
    setEditingUser(null);
    setFormVisible(true);
  };

  const openEditForm = (user) => {
    setEditingUser(user);
    setFormVisible(true);
  };

  const closeForm = () => {
    setEditingUser(null);
    setFormVisible(false);
  };

  // Routes to CREATE or UPDATE based on whether we are editing
  const handleFormSubmit = (formData) => {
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
    // SafeAreaProvider must wrap the app so SafeAreaView can read device insets
    <SafeAreaProvider>
      <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" backgroundColor="#F7F9FC" translucent={false} />

        {/* ── Header bar ── */}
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

        {/* ── Scrollable user list (READ) ── */}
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
            users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={openEditForm}
                onDelete={handleDeleteUser}
              />
            ))
          )}
        </ScrollView>

        {/* ── Add / Edit modal form (CREATE & UPDATE) ── */}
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
