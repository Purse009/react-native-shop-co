import React, { useEffect } from "react";
import { View, Text, Button, ActivityIndicator } from "react-native";
import {useNavigation} from '@react-navigation/native';
import { useUserStore } from "../../../models/useUserStore";
import { scale } from "react-native-size-matters";
import fontSize from "../../../utils/fontSize";
import colorApp from "../../../utils/colors";

export default function HomeScreen() {
    const { user, loading, error, loadUser } = useUserStore();
    const navigation = useNavigation();

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            {loading && <ActivityIndicator />}
            {error && (
                <Text style={{ fontSize: scale(16), color: colorApp.secondary }}>{error}</Text>
            )}
            {user ? (
                <Text style={{ fontSize: fontSize.xxxl }}>Welcome {user.name}</Text>
            ) : (
                <Text style={{ fontSize: fontSize.xxl  , color: colorApp.gray }}>No User</Text>
            )}
            <Button title="Reload" onPress={() => { navigation.navigate('ProductDetails') }
            } />
        </View>
    );
}
