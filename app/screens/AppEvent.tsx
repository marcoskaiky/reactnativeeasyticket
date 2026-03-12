import { Image, StyleSheet, Text, View, TextInput, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { DADOS_EVENTOS } from "../../mocks/event";

export default function AppEvent() {
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Eventos</Text>
            <TextInput 
                placeholder="Pesquisar eventos" 
                style={styles.searchInput}
                keyboardType="default"
            />

            <View style={styles.listContainer}>
                <FlatList
                    data={DADOS_EVENTOS}
                    renderItem={({ item }) => (
                        <View style={styles.card}>
                            <Image
                                source={{ uri: item.imagem }}
                                style={styles.cardImage}
                            />
                            <View style={styles.cardContent}>
                                <Text style={styles.cardTitle}>{item.titulo}</Text>
                                <Text style={styles.cardInfo}> {item.data}</Text>
                                <Text style={styles.cardInfo}> {item.local}</Text>
                                <Text style={styles.cardPrice}>{item.preco}</Text>
                            </View>
                        </View>
                    )}
                    keyExtractor={(item) => item.id}
                    scrollEnabled={true}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffffff",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 16,
        paddingHorizontal: 16,
        paddingTop: 12,
        
    },  
    searchInput: {
        height: 44,
        borderRadius: 8,
        backgroundColor: "#fff",
        paddingHorizontal: 12,
        marginHorizontal: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#e0e0e0",
    },
    listContainer: {
        flex: 1,
        paddingHorizontal: 16,
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 12,
        overflow: "hidden",
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardImage: {
        width: "100%",
        height: 200,
        backgroundColor: "#e0e0e0",
    },
    cardContent: {
        padding: 16,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 12,
        color: "#333",
    },
    cardInfo: {
        fontSize: 14,
        color: "#233227",
        marginBottom: 8,
        lineHeight: 20,
    },
    cardPrice: {
        fontSize: 16,
        fontFamily: "System",
        fontWeight: "bold",
        color: "#0c0b0b",
        marginTop: 12,
    },
});
