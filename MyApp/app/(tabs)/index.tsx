// import { useState } from 'react';
// import { Image } from 'expo-image';
// import * as ImagePicker from 'expo-image-picker';  // 🆕 import image picker
// import { Platform, StyleSheet, TextInput, Button, Alert, View, TouchableOpacity, Text } from 'react-native'; // 🆕 added TouchableOpacity & Text
// import { HelloWave } from '@/components/hello-wave';
// import ParallaxScrollView from '@/components/parallax-scroll-view';
// import { ThemedText } from '@/components/themed-text';
// import { ThemedView } from '@/components/themed-view';

// export default function HomeScreen() {
//   const [name, setName] = useState('');
//   const [title, setTitle] = useState('');
//   const [phone, setPhone] = useState('');
//   const [image, setImage] = useState(null);  // 🆕 state for selected image

//   // 🆕 pick image from camera or gallery
//   const pickImage = async (fromCamera = false) => {
//     let permissionResult = fromCamera
//       ? await ImagePicker.requestCameraPermissionsAsync()
//       : await ImagePicker.requestMediaLibraryPermissionsAsync();

//     if (!permissionResult.granted) {
//       Alert.alert('Permission required', 'Please grant camera/gallery permission');
//       return;
//     }

//     let result = fromCamera
//       ? await ImagePicker.launchCameraAsync({
//           allowsEditing: true,
//           aspect: [4, 3],
//           quality: 0.7,
//         })
//       : await ImagePicker.launchImageLibraryAsync({
//           allowsEditing: true,
//           aspect: [4, 3],
//           quality: 0.7,
//         });

//     if (!result.canceled) {
//       setImage(result.assets[0].uri);
//     }
//   };

//   const handleSubmit = async () => {
//     if (!name || !title || !phone || !image) {  // 🆕 also check image
//       Alert.alert('Error', 'Please fill all fields and select an image');
//       return;
//     }

//     console.log("submitted", name, title, phone, image);
//     try {
//       const formData = new FormData();
//       formData.append('name', name);
//       formData.append('phone', phone);
//       formData.append('title', title);
      
//       // 🆕 append image to FormData
//       formData.append('image', {
//         uri: image,
//         name: 'upload.jpg',
//         type: 'image/jpeg',
//       });

//       const response = await fetch('http://10.102.107.156:8000/api/v1/response/create', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'multipart/form-data', // 🆕 set proper header
//         },
//         body: formData,
//       });

//       if (response.ok) {
//         const data = await response.json();
//         Alert.alert('Success', 'Data submitted successfully!');
//         console.log('API Response:', data);
//         setName('');
//         setTitle('');
//         setPhone('');
//         setImage(null); // 🆕 reset image
//       } else {
//         const errorText = await response.text();
//         Alert.alert('Error', `Failed: ${errorText}`);
//       }
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Error', 'Something went wrong');
//     }
//   };

//   return (
//     <ParallaxScrollView
//       headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
//       headerImage={
//         <Image
//           source={require('@/assets/images/partial-react-logo.png')}
//           style={styles.reactLogo}
//         />
//       }>
//       <ThemedView style={styles.titleContainer}>
//         <ThemedText type="title">Welcome!</ThemedText>
//         <HelloWave />
//       </ThemedView>

//       {/* Form Section */}
//       <View style={styles.formContainer}>
//         <TextInput
//           style={styles.input}
//           placeholder="Enter your name"
//           value={name}
//           onChangeText={setName}
//         />
//         <TextInput
//           style={styles.input}
//           placeholder="Enter your title"
//           value={title}
//           onChangeText={setTitle}
//         />
//         <TextInput
//           style={styles.input}
//           placeholder="Enter your phone number"
//           value={phone}
//           keyboardType="phone-pad"
//           onChangeText={setPhone}
//         />

//         {/* 🆕 Image Picker Buttons */}
//         <View style={styles.imagePickerContainer}>
//           <TouchableOpacity style={styles.imageButton} onPress={() => pickImage(false)}>
//             <Text style={styles.imageButtonText}>Pick from Gallery</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.imageButton} onPress={() => pickImage(true)}>
//             <Text style={styles.imageButtonText}>Take a Photo</Text>
//           </TouchableOpacity>
//         </View>

//         {/* 🆕 Preview selected image */}
//         {image && (
//           <Image
//             source={{ uri: image }}
//             style={styles.previewImage}
//             contentFit="cover"
//           />
//         )}

//         <Button title="Submit" onPress={handleSubmit} />
//       </View>
//     </ParallaxScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   titleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//     marginBottom: 20,
//   },
//   reactLogo: {
//     height: 178,
//     width: 290,
//     bottom: 0,
//     left: 0,
//     position: 'absolute',
//   },
//   formContainer: {
//     marginTop: 20,
//     padding: 16,
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 6,
//     elevation: 3,
//     gap: 12,
//   },
//   input: {
//     height: 45,
//     borderColor: '#ccc',
//     borderWidth: 1,
//     borderRadius: 8,
//     paddingHorizontal: 10,
//     backgroundColor: '#f9f9f9',
//   },
//   // 🆕 styles for image picker
//   imagePickerContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     gap: 10,
//     marginTop: 10,
//   },
//   imageButton: {
//     flex: 1,
//     backgroundColor: '#4a90e2',
//     padding: 10,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   imageButtonText: {
//     color: '#fff',
//     fontWeight: '600',
//   },
//   previewImage: {
//     width: '100%',
//     height: 200,
//     borderRadius: 12,
//     marginTop: 10,
//   },
// });


import { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function Index() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const loadUser = async () => {
      const savedUser = await AsyncStorage.getItem("user");
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    };
    loadUser();
  }, []);

  return (
    <View style={styles.container}>
      {!user ? (
        <>
          <Text style={styles.text}>⚠️ Please login first to create a post</Text>
          <Button title="Go to Login" onPress={() => router.push("/login")} />
        </>
      ) : (
        <>
          <Text style={styles.text}>
            ✅ Welcome {user.username}, now you can create a post
          </Text>
          <Button title="Go to Create Post" onPress={() => router.push("/createPost")} />
          <View style={{ marginTop: 20 }}>
            <Button
              title="Logout"
              color="red"
              onPress={async () => {
                await AsyncStorage.removeItem("user");
                setUser(null);
              }}
            />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    padding: 20,
    backgroundColor: "#fff"   // ✅ white background
  },
  text: { 
    fontSize: 18, 
    fontWeight: "600", 
    marginBottom: 20, 
    textAlign: "center" 
  },
});
