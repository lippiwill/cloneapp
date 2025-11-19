import React from "react";
import { ScrollView, View, Text, TouchableOpacity } from "react-native";
import { styles } from "./style";
import { FontAwesome5, MaterialIcons, Entypo } from "@expo/vector-icons";

export default function Home() {
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.balanceLabel}>VOCÊ TEM</Text>
        <Text style={styles.balance}>6,11</Text>
        <Text style={styles.balanceSub}>Saldo em R$</Text>

        <Text style={styles.sectionTitle}>ESTACIONAR EM:</Text>
        <Text style={styles.city}>Teresópolis</Text>

        <Text style={styles.sectionTitle}>POR FAVOR, SELECIONE O VEÍCULO</Text>
        <View style={styles.vehicleRow}>
          <View style={styles.vehicleBox}>
            <FontAwesome5
              name="car-side"
              size={24}
              color="#007aff"
              style={[styles.vehicleIcon, { transform: [{ scaleX: -1 }] }]}
            />
            <Text style={styles.vehiclePlate}>QOR4E43</Text>
            <Text style={styles.vehicleModel}>Voyage</Text>
          </View>
          <TouchableOpacity style={styles.addVehicleBox}>
            <Text style={styles.addVehicleIcon}>➕</Text>
            <Text style={styles.addVehicleText}>Incluir Veículo</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoRow}>
          <MaterialIcons
            name="info"
            size={24}
            color="#007aff"
            style={styles.infoIcon}
          />
          <Text style={styles.infoText}>
            POR FAVOR, SELECIONE O SETOR DE ESTACIONAMENTO
          </Text>
        </View>
        <View style={styles.zoneRow}>
          <TouchableOpacity style={styles.zoneBox}>
            <Text style={styles.zoneText}>ZONA COMERCIAL</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.zoneBox}>
            <Text style={styles.zoneText}>ZONA TURISTICA</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.zoneBox}>
            <Text style={styles.zoneText}>DESC.30% COMERCIAL</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.alarmContainer}>
          <Text style={styles.alarmLabel}>ALARME ⏰</Text>
          <View style={styles.alarmRow}>
            <Text style={styles.alarmBox}>10 Mins</Text>
            <Text style={styles.alarmBox}>0 Mins</Text>
            <Text style={styles.alarmBox}>0 Mins</Text>
            <Text style={styles.alarmBox}>0 Mins</Text>
            <Text style={styles.alarmBox}>0 Mins</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.confirmContainer}>
        <TouchableOpacity style={styles.confirmButton}>
          <Text style={styles.confirmText}>Seguir para Confirmação</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerItem}>
          <FontAwesome5 name="car-side" size={18} style={styles.footerIcon} />
          <Text style={styles.footerText}>Início</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerItem}>
          <MaterialIcons name="person" size={18} style={styles.footerIcon} />
          <Text style={styles.footerText}>Cadastro</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerItem}>
          <MaterialIcons
            name="assignment"
            size={18}
            style={styles.footerIcon}
          />
          <Text style={styles.footerText}>Regularize</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerItem}>
          <FontAwesome5 name="file-alt" size={18} style={styles.footerIcon} />
          <Text style={styles.footerText}>Extrato</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerItem}>
          <Entypo name="menu" size={18} style={styles.footerIcon} />
          <Text style={styles.footerText}>Mais</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
