import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { User } from '@supabase/supabase-js';

export interface DocumentData {
    id: string;
    file_name: string;
    file_type: string;
    status: 'UPLOADED' | 'PROCESSING' | 'PROCESSED' | 'FAILED' | 'NEEDS_REVIEW';
    ai_classification: string | null;
    ai_confidence: number | null;
    uploaded_at: string;
    gcs_signed_url?: string;
    error_message?: string;
    storage_path?: string; // Added for Supabase storage
}

export function useDocuments() {
    const [documents, setDocuments] = useState<DocumentData[]>([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<User | null>(null);
    const supabase = createClient();

    useEffect(() => {
        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
            if (!user) {
                setDocuments([]);
                setLoading(false);
            }
        };
        getUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        return () => subscription.unsubscribe();
    }, []);

    useEffect(() => {
        if (!user) return;

        const fetchDocuments = async () => {
            setLoading(true);

            const { data, error } = await supabase
                .from('user_documents')
                .select('*')
                .eq('user_id', user.id)
                .order('uploaded_at', { ascending: false });

            if (error) {
                console.error("Error fetching documents:", error);
            } else {
                setDocuments(data as DocumentData[]);
            }
            setLoading(false);
        };

        fetchDocuments();

        // Realtime subscription
        const channel = supabase
            .channel('user_documents_changes')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'user_documents',
                    filter: `user_id=eq.${user.id}`,
                },
                (payload) => {
                    // Simple refresh for now, or optimise to updade state
                    fetchDocuments();
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [user]);

    return { documents, loading, user };
}
