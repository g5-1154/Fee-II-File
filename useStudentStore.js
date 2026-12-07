import { create } from 'zustand';
import { toast } from 'react-toastify';
import { supabase } from './supabaseClient';

export const useStudentStore = create((set) => ({
    students: [],

    user: null,
    // -- AUTHENTICATION ACTIONS ---
    signUp: async (email, password) => {
        try {
            const { data, error } = await supabase.auth.signUp({ email, password });
            if (error) throw error;
            set({ user: data.user });
            toast.success(
                "Account created: Check your email if confirmation is enabled.",
            );
        } catch (err) {
            toast.error(err.message || "sign up failed...");
        }
    },

    signIn: async (email, password) => {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });
            if (error) throw error;
            set({ user: data.user });
            toast.success("Signed in successfully!");
        } catch (err) {
            toast.error(err.message || "sign in failed...");
        }
    },

    signOut: async () => {
        try {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;
            set({ user: null, students: [] });
            toast.success("Signed out!");
        } catch (err) {
            toast.error(err.message || "sign out failed...");
        }
    },

    getRecords: async () => {
        try {
            const { data, error } = await supabase
                .from('Students')
                .select('*')
                .order('id', { ascending: true });

            if (error) throw error;
            set({ students: data });
        } catch (error) {
            toast.error(error.message || 'Action failed...');
        }
    },

    addRecord: async (newRecord) => {
        try {
            const { data, error } = await supabase
                .from('Students')
                .insert([newRecord]) 
                .select();

            if (error) throw error;

            set((store) => ({
                students: [...store.students, data[0]],
            }));
            toast.success('Student added successfully!');
        } catch (error) {
            toast.error(error.message || 'Action failed...');
        }
    },

    updateRecord: async (id, updatedData) => {
        try {
            const { data, error } = await supabase
                .from('Students')
                .update(updatedData) 
                .eq("id", id)
                .select();

            if (error) throw error;

            set((store) => ({
                students: store.students.map((student) =>
                    student.id === id ? data[0] : student
                ),
            }));
            toast.success("Student records updated!");
        } catch (err) {
            toast.error(err.message || "Action failed...");
        }
    },

    deleteRecord: async (id) => {
        try {
            const { error } = await supabase.from('Students').delete().eq('id', id);

            if (error) throw error;

            set((store) => ({
                students: store.students.filter((student) => student.id !== id)
            }));
            toast.success('Student removed successfully');
        } catch (error) {
            toast.error(error.message || 'Action failed...');
        }
    },
}));