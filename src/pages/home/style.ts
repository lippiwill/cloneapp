import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    padding: 20,
    paddingBottom: 180,
  },
  balanceLabel: {
    fontSize: 16,
    textAlign: "center",
    color: "#555",
  },
  balance: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#007aff",
    textAlign: "center",
  },
  balanceSub: {
    fontSize: 14,
    textAlign: "center",
    color: "#777",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginTop: 20,
    marginBottom: 5,
  },
  city: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 15,
  },
  vehicleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  vehicleBox: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    padding: 10,
    marginRight: 10,
    alignItems: "center",
  },
  vehicleIcon: {
    marginBottom: 5,
  },
  vehiclePlate: {
    fontSize: 16,
    fontWeight: "bold",
  },
  vehicleModel: {
    fontSize: 14,
    color: "#555",
  },
  addVehicleBox: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
  },
  addVehicleIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  addVehicleText: {
    fontSize: 14,
    color: "#007aff",
    fontWeight: "bold",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  infoIcon: {
    marginRight: 8,
  },
  infoText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
  zoneRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  zoneBox: {
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    width: "30%",
    alignItems: "center",
  },
  zoneText: {
    fontSize: 12,
    fontWeight: "bold",
    textAlign: "center",
  },
  alarmContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
    marginTop: -5,
  },
  alarmLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    textAlignVertical: "center",
  },
  alarmRow: {
    flexDirection: "row",
    gap: 8,
  },
  alarmBox: {
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 12,
    marginLeft: 5,
  },
  confirmContainer: {
    position: "absolute",
    bottom: 90,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
  },
  confirmButton: {
    backgroundColor: "#e6e6e6",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  confirmText: {
    color: "#333",
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  footerItem: {
    alignItems: "center",
  },
  footerIcon: {
    marginBottom: 2,
    color: "#007aff",
  },
  footerText: {
    fontSize: 12,
    color: "#333",
  },
});
