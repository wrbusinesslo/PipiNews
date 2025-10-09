import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NewsScreen() {
  const dummyNews = [
    { id: 1, title: '科技新聞：AI 發展最新趨勢', category: '科技', time: '2小時前' },
    { id: 2, title: '財經快報：股市今日表現', category: '財經', time: '3小時前' },
    { id: 3, title: '體育新聞：世界盃賽況更新', category: '體育', time: '5小時前' },
    { id: 4, title: '國際要聞：氣候變化議題', category: '國際', time: '1天前' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>最新新聞</Text>
          <Text style={styles.headerSubtitle}>即時更新，精選內容</Text>
        </View>

        <View style={styles.newsCategories}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {['全部', '科技', '財經', '體育', '國際'].map((category) => (
              <TouchableOpacity key={category} style={styles.categoryButton}>
                <Text style={styles.categoryText}>{category}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.newsList}>
          {dummyNews.map((news) => (
            <TouchableOpacity key={news.id} style={styles.newsCard}>
              <View style={styles.newsContent}>
                <Text style={styles.newsTitle}>{news.title}</Text>
                <View style={styles.newsInfo}>
                  <Text style={styles.newsCategory}>{news.category}</Text>
                  <Text style={styles.newsTime}>{news.time}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    padding: 16,
  },
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  newsCategories: {
    marginBottom: 20,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#007AFF',
    borderRadius: 20,
    marginRight: 8,
  },
  categoryText: {
    color: '#fff',
    fontWeight: '500',
  },
  newsList: {
    gap: 12,
  },
  newsCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  newsContent: {
    flex: 1,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  newsInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  newsCategory: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  newsTime: {
    fontSize: 12,
    color: '#999',
  },
});