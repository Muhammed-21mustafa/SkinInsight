import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Modal,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as ImagePicker from 'expo-image-picker';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system/legacy';
import ViewShot from 'react-native-view-shot';
import { FontAwesome5 } from '@expo/vector-icons';
import { GOOGLE_AI_STUDIO_API_KEY } from './config';
const analyzeImageWithGoogleAIStudio = async (imageUri) => {
  try {
    // --- DÜZELTME BURADA ---
    // FileSystem.EncodingType.Base64 yerine doğrudan 'base64' kullanıyoruz.
    const base64Image = await FileSystem.readAsStringAsync(imageUri, {
      encoding: 'base64',
    });

    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GOOGLE_AI_STUDIO_API_KEY}`;
    
    const payload = {
      contents: [{
        parts: [
          {
            text: `You are a visual skin analysis AI. Your only task is to analyze the visual characteristics of the skin in the provided photograph in Turkish.
Base your analysis ONLY on what is directly visible in the image. Do not infer internal states like 'hydration level' or 'elasticity'. Instead, describe the visual symptoms (e.g., 'dullness', 'fine lines'). Do not provide any medical diagnoses.
Respond ONLY with a valid JSON object in the following format, without any extra text or markdown backticks:
{
  "visualAnalysis": [
    {"findingType": "Parlama (Yağlanma)", "observation": "Alın ve burun bölgesinde (T-Bölgesi) belirgin bir parlama mevcut.", "severity": "Orta"},
    {"findingType": "Cilt Tonu", "observation": "Yanaklarda hafif bir kızarıklık ve genel olarak mat bir görünüm var.", "severity": "Hafif"},
    {"findingType": "Gözenekler", "observation": "Burun kenarlarında gözenekler belirginleşmiş.", "severity": "Hafif"},
    {"findingType": "Çizgiler", "observation": "Göz çevresinde mimik kaynaklı ince çizgiler gözlemlendi.", "severity": "Hafif"}
  ],
  "estimatedSkinType": {
    "guess": "Karma Cilt",
    "reason": "T-bölgesindeki parlama ve yanaklardaki daha mat görünüm, karma cilt tipinin en yaygın görsel belirtisidir."
  },
  "keyFocusAreas": [
    "T-Bölgesindeki parlamayı dengelemek",
    "Cilt tonunu eşitlemek ve canlandırmak",
    "Gözenek görünümünü azaltmak"
  ],
  "ingredientSuggestions": [
    {"ingredient": "Niasinamid (B3 Vitamini)", "purpose": "Gözlemlenen parlaklığı azaltmaya, yağ dengesini sağlamaya ve gözenek görünümünü iyileştirmeye yardımcı olur."},
    {"ingredient": "Salisilik Asit (BHA)", "purpose": "Belirgin gözeneklerin içini temizleyerek daha pürüzsüz bir cilt dokusu sağlar."},
    {"ingredient": "C Vitamini", "purpose": "Mat görünümü canlandırmaya ve cilt tonunu eşitlemeye yardımcı olan güçlü bir antioksidandır."},
    {"ingredient": "Hyaluronik Asit", "purpose": "İnce çizgi görünümünü azaltmak ve cilde daha dolgun bir görünüm kazandırmak için nemi cilde çeker."}
  ],
  "disclaimer": "Bu analiz tıbbi bir teşhis değildir. Ciddi cilt sorunları için bir dermatoloğa danışınız."
}`
          },
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image
            }
          }
        ]
      }]
    };

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    
    if (data.candidates && data.candidates[0].content) {
      const resultString = data.candidates[0].content.parts[0].text;
      const cleanedString = resultString.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleanedString);
    } else {
      console.error("Google AI Studio API Cevap Hatası:", data);
      throw new Error(data.error?.message || 'Yapay zekadan geçerli bir cevap alınamadı.');
    }

  } catch (error) {
    console.error("Google AI Studio API Hatası:", error);
    Alert.alert('Analiz Başarısız', `Detay: ${error.message}`);
    return null;
  }
};

export default function App() {
  const [imageUri, setImageUri] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const resultViewRef = useRef();

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      handleImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('İzin Gerekli', 'Üzgünüz, bu özelliği kullanmak için kamera iznine ihtiyacımız var.');
      return;
    }
    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      handleImage(result.assets[0].uri);
    }
  };

  const handleImage = async (uri) => {
    setImageUri(uri);
    setIsLoading(true);
    setAnalysisResult(null);
    const result = await analyzeImageWithGoogleAIStudio(uri);
    if (result) {
        setAnalysisResult(result);
    }
    setIsLoading(false);
  };

  const resetApp = () => {
    setImageUri(null);
    setAnalysisResult(null);
    setIsLoading(false);
  };

  const shareResult = async () => {
    try {
      const uri = await resultViewRef.current.capture();
      await Sharing.shareAsync(uri);
    } catch (error) {
      console.error('Paylaşım sırasında hata:', error);
      Alert.alert('Hata', 'Sonuç paylaşılırken bir sorun oluştu.');
    }
  };

  if (analysisResult) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="auto" /> 
        <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={true}>
          <ViewShot ref={resultViewRef} options={{ format: 'jpg', quality: 0.9 }} style={{ backgroundColor: '#fff' }}>
              <View style={styles.resultCard}>
                  <Text style={styles.resultTitle}>İşte Analiz Sonucun!</Text>
                  <Image source={{ uri: imageUri }} style={styles.resultImage} />
                  
                  {/* Cilt Tipi Tahmini */}
                  <Text style={styles.resultSectionTitle}>Tahmini Cilt Tipi</Text>
                  <Text style={styles.resultText}>{analysisResult.estimatedSkinType.guess}</Text>
                  <Text style={styles.resultSubText}>{analysisResult.estimatedSkinType.reason}</Text>
                  
                  {/* Görsel Analiz */}
                  <Text style={styles.resultSectionTitle}>Görsel Analiz</Text>
                  {analysisResult.visualAnalysis.map((finding, index) => (
                    <View key={index} style={styles.findingItem}>
                      <Text style={styles.findingType}>{finding.findingType}</Text>
                      <Text style={styles.findingObservation}>{finding.observation}</Text>
                      <Text style={styles.findingSeverity}>Şiddet: {finding.severity}</Text>
                    </View>
                  ))}
                  
                  {/* Odaklanılacak Alanlar */}
                  <Text style={styles.resultSectionTitle}>Odaklanılacak Alanlar</Text>
                  {analysisResult.keyFocusAreas.map((area, index) => (
                    <Text key={index} style={styles.resultText}>• {area}</Text>
                  ))}
                  
                  {/* İçerik Önerileri */}
                  <Text style={styles.resultSectionTitle}>Önerilen İçerikler</Text>
                  {analysisResult.ingredientSuggestions.map((ingredient, index) => (
                    <View key={index} style={styles.ingredientItem}>
                      <Text style={styles.ingredientName}>{ingredient.ingredient}</Text>
                      <Text style={styles.ingredientPurpose}>{ingredient.purpose}</Text>
                    </View>
                  ))}
                  
                  {/* Uyarı */}
                  <Text style={styles.disclaimerText}>{analysisResult.disclaimer}</Text>
              </View>
          </ViewShot>
        </ScrollView>
        <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.actionButton} onPress={shareResult}>
                <FontAwesome5 name="share-alt" size={20} color="white" />
                <Text style={styles.buttonText}>Sonucu Paylaş</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]} onPress={resetApp}>
                <FontAwesome5 name="redo" size={20} color="#3498db" />
                <Text style={[styles.buttonText, styles.secondaryButtonText]}>Yeni Analiz Yap</Text>
            </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (isLoading) {
    return (
      <View style={[styles.container, styles.center]}>
        <StatusBar style="auto" /> 
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={styles.loadingText}>Analiz ediliyor...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.center}>
        <FontAwesome5 name="spa" size={60} color="#3498db" style={{ marginBottom: 20 }}/>
        <Text style={styles.title}>Cilt Analizi</Text>
        <Text style={styles.subtitle}>Cildine özel bakım önerileri için bir fotoğraf yükle.</Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={takePhoto}>
            <FontAwesome5 name="camera" size={20} color="white" />
            <Text style={styles.buttonText}>Fotoğraf Çek</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]} onPress={pickImage}>
            <FontAwesome5 name="image" size={20} color="#3498db" />
            <Text style={[styles.buttonText, styles.secondaryButtonText]}>Galeriden Yükle</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.footerText}>
        Gizlilik Politikası ve Kullanım Koşulları
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContainer: {
    flex: 1,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#34498e',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 10,
    backgroundColor: '#f8f9fa',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  actionButton: {
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  secondaryButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#3498db',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
  },
  secondaryButtonText: {
    color: '#3498db',
  },
  footerText: {
    textAlign: 'center',
    color: '#bdc3c7',
    fontSize: 12,
  },
  loadingText: {
    marginTop: 15,
    fontSize: 18,
    color: '#34495e',
  },
  resultCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    margin: 20,
    alignItems: 'flex-start',
    width: '100%',
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#34495e',
    marginBottom: 15,
    alignSelf: 'center',
  },
  resultImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: 'center',
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#3498db',
  },
  resultSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 15,
    marginBottom: 5,
  },
  resultText: {
    fontSize: 16,
    color: '#34495e',
    lineHeight: 24,
  },
  resultSubText: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
    fontStyle: 'italic',
    marginBottom: 10,
  },
  findingItem: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
  },
  findingType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  findingObservation: {
    fontSize: 14,
    color: '#34495e',
    lineHeight: 20,
    marginBottom: 4,
  },
  findingSeverity: {
    fontSize: 12,
    color: '#e74c3c',
    fontWeight: '600',
  },
  ingredientItem: {
    backgroundColor: '#ecf0f1',
    padding: 10,
    marginVertical: 4,
    borderRadius: 6,
  },
  ingredientName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 4,
  },
  ingredientPurpose: {
    fontSize: 13,
    color: '#34495e',
    lineHeight: 18,
  },
  disclaimerText: {
    fontSize: 12,
    color: '#e67e22',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 15,
    padding: 10,
    backgroundColor: '#fdf2e9',
    borderRadius: 6,
  },
});