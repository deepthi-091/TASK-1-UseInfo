// components/UserForm.js
// Bottom-sheet modal form used for both CREATE and UPDATE operations.
// Props:
//   visible      — boolean controlling modal visibility
//   onClose      — callback fired when the form is dismissed
//   onSubmit     — callback(formData) fired on valid submission
//   editingUser  — user object when editing, null when creating

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const EMPTY_FORM = { name: '', role: '', email: '', phone: '' };
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const UserForm = ({ visible, onClose, onSubmit, editingUser }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // Pre-fill for EDIT, blank for CREATE
  useEffect(() => {
    if (editingUser) {
      const { name, role, email, phone } = editingUser;
      setForm({ name, role, email, phone });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editingUser, visible]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = 'Name is required';
    if (!form.role.trim())  e.role  = 'Role is required';
    if (!form.email.trim()) {
      e.email = 'Email is required';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      e.email = 'Enter a valid email address';
    }
    if (!form.phone.trim()) e.phone = 'Phone is required';
    return e;
  };

  const handleSubmit = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(form);
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const handleClose = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      statusBarTranslucent={true}   // ← Android: modal covers status bar area properly
      onRequestClose={handleClose}
    >
      {/*
        FIX: The outer wrapper MUST be a plain View with flex:1, NOT KeyboardAvoidingView.
        On Android, KeyboardAvoidingView as the direct child of a transparent Modal
        collapses to zero height — the sheet never appears.
        Solution: View handles the full-screen dim overlay; KeyboardAvoidingView
        wraps only the sheet content at the bottom.
      */}
      <View style={styles.overlay}>

        {/* Tappable dim area — tap outside sheet to close */}
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          activeOpacity={1}
          onPress={handleClose}
        />

        {/* KeyboardAvoidingView wraps ONLY the sheet, not the whole screen */}
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View style={styles.sheet}>

            {/* ── Header ── */}
            <View style={styles.header}>
              <Text style={styles.title}>
                {editingUser ? 'Edit User' : 'Add New User'}
              </Text>
              <TouchableOpacity onPress={handleClose} style={styles.closeBtn}>
                <Text style={styles.closeBtnText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {/* ── Full Name ── */}
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Full Name</Text>
                <TextInput
                  style={[styles.input, errors.name && styles.inputError]}
                  value={form.name}
                  onChangeText={(v) => handleChange('name', v)}
                  placeholder="e.g. Jane Doe"
                  placeholderTextColor="#BBBBBB"
                  autoCapitalize="words"
                  returnKeyType="next"
                />
                {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
              </View>

              {/* ── Role / Title ── */}
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Role / Title</Text>
                <TextInput
                  style={[styles.input, errors.role && styles.inputError]}
                  value={form.role}
                  onChangeText={(v) => handleChange('role', v)}
                  placeholder="e.g. Frontend Developer"
                  placeholderTextColor="#BBBBBB"
                  autoCapitalize="words"
                  returnKeyType="next"
                />
                {errors.role ? <Text style={styles.errorText}>{errors.role}</Text> : null}
              </View>

              {/* ── Email Address ── */}
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Email Address</Text>
                <TextInput
                  style={[styles.input, errors.email && styles.inputError]}
                  value={form.email}
                  onChangeText={(v) => handleChange('email', v)}
                  placeholder="e.g. jane@company.com"
                  placeholderTextColor="#BBBBBB"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="next"
                />
                {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
              </View>

              {/* ── Phone Number ── */}
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Phone Number</Text>
                <TextInput
                  style={[styles.input, errors.phone && styles.inputError]}
                  value={form.phone}
                  onChangeText={(v) => handleChange('phone', v)}
                  placeholder="e.g. +1 (555) 123-4567"
                  placeholderTextColor="#BBBBBB"
                  keyboardType="phone-pad"
                  returnKeyType="done"
                />
                {errors.phone ? <Text style={styles.errorText}>{errors.phone}</Text> : null}
              </View>

              {/* ── Submit ── */}
              <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
                <Text style={styles.submitBtnText}>
                  {editingUser ? 'Save Changes' : 'Add User'}
                </Text>
              </TouchableOpacity>

              {/* ── Cancel ── */}
              <TouchableOpacity style={styles.cancelBtn} onPress={handleClose}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
            </ScrollView>

          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  // Full-screen dim overlay — plain View so it always fills the screen on Android
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  // White bottom sheet
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 8,
    maxHeight: '92%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBtnText: {
    fontSize: 13,
    color: '#555',
    fontWeight: '700',
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1A1A2E',
    backgroundColor: '#FAFAFA',
  },
  inputError: {
    borderColor: '#D32F2F',
    backgroundColor: '#FFF8F8',
  },
  errorText: {
    color: '#D32F2F',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 2,
  },
  submitBtn: {
    backgroundColor: '#4A90D9',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 12,
    shadowColor: '#4A90D9',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 4,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  cancelBtn: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  cancelBtnText: {
    color: '#999',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default UserForm;
