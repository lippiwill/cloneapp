import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.85)",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#007aff",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: "#ccc",
    fontSize: 16,
    paddingVertical: 6,
    marginBottom: 12,
    color: "#000",
    flex: 0,
  },
  passwordRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  mostrar: {
    color: "#007aff",
    fontWeight: "bold",
    fontSize: 14,
    marginLeft: 10,
  },
  optionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkboxLabel: {
    marginLeft: 5,
    fontSize: 14,
    color: "#333",
  },
  link: {
    color: "#007aff",
    fontWeight: "bold",
    fontSize: 14,
  },
  button: {
    backgroundColor: "#007aff",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 16,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
  },
  registerText: {
    fontSize: 14,
    color: "#555",
    marginRight: 5,
  },
  social: {
    marginTop: 10,
  },
  socialTitle: {
    textAlign: "center",
    fontSize: 13,
    color: "#666",
    marginBottom: 8,
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },
  iconBtn: {
    padding: 10,
    borderRadius: 50,
    backgroundColor: "#fff",
    elevation: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  iconOnly: {
    width: 32,
    height: 32,
    resizeMode: "contain",
  },
});
