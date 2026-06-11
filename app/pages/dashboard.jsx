import React from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Dimensions,
} from "react-native";

import {
  LineChart,
  PieChart,
} from "react-native-chart-kit";

const larguraTela = Dimensions.get("window").width;

export default function Dashboard() {
  const dadosGraficoLinha = {
    labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"],
    datasets: [
      {
        data: [20, 30, 45, 66, 77, 99],
      },
    ],
  };

  const dadosPizza = [
    {
      name: "Temperatura",
      population: 35,
      color: "#FF6384",
      legendFontColor: "#333",
      legendFontSize: 14,
    },
    {
      name: "Umidade",
      population: 40,
      color: "#36A2EB",
      legendFontColor: "#333",
      legendFontSize: 14,
    },
    {
      name: "Vento",
      population: 25,
      color: "#FFCE56",
      legendFontColor: "#333",
      legendFontSize: 14,
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>
        🌦️ Dashboard Climático
      </Text>

      <View style={styles.card}>
        <Text style={styles.info}>
          🌡️ Temperatura: 25°C
        </Text>

        <Text style={styles.info}>
          💧 Umidade: 68%
        </Text>

        <Text style={styles.info}>
          🌬️ Vento: 12 km/h
        </Text>

        <Text style={styles.info}>
          📍 Estação: Araçatuba
        </Text>
      </View>

      <Text style={styles.subtitulo}>
        Histórico de Temperaturas
      </Text>

      <LineChart
        data={dadosGraficoLinha}
        width={larguraTela - 30}
        height={220}
        yAxisSuffix="°"
        chartConfig={{
          backgroundColor: "#1976D2",
          backgroundGradientFrom: "#1976D2",
          backgroundGradientTo: "#42A5F5",
          decimalPlaces: 0,
          color: (opacity = 1) =>
            `rgba(255,255,255,${opacity})`,
          labelColor: (opacity = 1) =>
            `rgba(255,255,255,${opacity})`,
        }}
        bezier
        style={styles.grafico}
      />

      <Text style={styles.subtitulo}>
        Distribuição Climática
      </Text>

      <PieChart
        data={dadosPizza}
        width={larguraTela - 30}
        height={220}
        chartConfig={{
          color: (opacity = 1) =>
            `rgba(0,0,0,${opacity})`,
        }}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
        absolute
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "#F4F8FC",
    alignItems: "center",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0F4C81",
    marginVertical: 20,
  },

  subtitulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    color: "#0F4C81",
  },

  card: {
    width: "100%",
    backgroundColor: "#FFF",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 5,
  },

  info: {
    fontSize: 18,
    marginBottom: 10,
  },

  grafico: {
    borderRadius: 16,
  },
});