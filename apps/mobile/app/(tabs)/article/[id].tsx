import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";

interface ArticleAttributes {
  title: string;
  content?: string;
}

interface ArticleDetail {
  id: number;
  attributes: ArticleAttributes;
}

export default function ArticlePage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [article, setArticle] = useState<ArticleDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const loadArticle = async () => {
      try {
        const res = await fetch(`http://localhost:1337/api/articles/${id}?populate=*`);
        const json = await res.json();
        setArticle(json.data || null);
      } catch (err) {
        console.error("Error fetching article:", err);
      } finally {
        setLoading(false);
      }
    };

    loadArticle();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#555" />
        <Text style={styles.loadingText}>Loading article...</Text>
      </View>
    );
  }

  if (!article) {
    return (
      <View style={styles.loaderContainer}>
        <Text>Article not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{article.attributes.title}</Text>
      <Text style={styles.content}>
        {article.attributes.content || "No content available."}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#f9fafb", flexGrow: 1 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 12 },
  content: { fontSize: 16, lineHeight: 24 },
  loaderContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 8, fontSize: 16, color: "#555" },
});
