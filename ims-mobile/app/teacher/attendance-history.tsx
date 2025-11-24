// app/teacher/attendance-history.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Platform,
  LayoutAnimation,
  UIManager,
  Alert,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useLocalSearchParams } from "expo-router";
import { TeacherService } from "../../services/teacher";
import dayjs from "dayjs";

import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import * as Print from "expo-print";
import * as XLSX from "xlsx";

// ⭐ Enable LayoutAnimation on Android
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function AttendanceHistory() {
  const { classId } = useLocalSearchParams<{ classId: string }>();

  const [fromDate, setFromDate] = useState<Date>(new Date());
  const [toDate, setToDate] = useState<Date>(new Date());
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<any[]>([]);
  const [filter, setFilter] = useState<"all" | "present" | "absent" | "late">(
    "all"
  );

  // Collapsible legend
  const [showLegend, setShowLegend] = useState(false);

  const formattedFrom = dayjs(fromDate).format("YYYY-MM-DD");
  const formattedTo = dayjs(toDate).format("YYYY-MM-DD");

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const res = await TeacherService.attendanceHistory(
        classId!,
        formattedFrom,
        formattedTo
      );
      setHistory(res.attendance || []);
    } catch (err: any) {
      alert(err.message || "Failed to fetch attendance");
    } finally {
      setLoading(false);
    }
  };

  // Smooth animation when filter changes
  const handleFilterChange = (value: "all" | "present" | "absent" | "late") => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setFilter(value);
  };

  // -------- XLSX export --------
  const exportXLSX = async () => {
    try {
      if (!history || history.length === 0) {
        Alert.alert("Export", "No attendance data to export.");
        return;
      }

      // Build flat rows: Date, StudentID, Status
      const rows = history.flatMap((entry: any) =>
        (entry.records || []).map((r: any) => ({
          Date: entry.date,
          StudentID: r.student_id,
          Status: r.status,
        }))
      );

      // Create worksheet & workbook
      const ws = XLSX.utils.json_to_sheet(rows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Attendance");

      // Write workbook as base64
      const wbout = XLSX.write(wb, { type: "base64", bookType: "xlsx" });

      const filename = `${(FileSystem as any).documentDirectory}attendance_${Date.now()}.xlsx`;

      await FileSystem.writeAsStringAsync(filename, wbout, {
  encoding: "base64",
});

      // Share the file
      await Sharing.shareAsync(filename, {
        mimeType:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        dialogTitle: "Export Attendance (XLSX)",
      });
    } catch (err: any) {
      console.error("exportXLSX error", err);
      Alert.alert("Export failed", err.message || "Could not export XLSX");
    }
  };

  // -------- PDF export (HTML -> PDF via expo-print) --------
  const buildHTMLForPDF = (entries: any[]) => {
    // Simple style inline for the PDF
    const style = `
      <style>
        body { font-family: -apple-system, Roboto, 'Helvetica Neue', Arial; padding: 16px; color: #111; }
        h1 { font-size: 18px; margin-bottom: 6px; }
        .summary { display:flex; gap:8px; margin-bottom:12px; }
        .chip { padding:6px 10px; border-radius:6px; font-weight:600; }
        .present { background:#d1fae5; color:#065f46; border:1px solid #065f46; }
        .absent { background:#fee2e2; color:#991b1b; border:1px solid #991b1b; }
        .late { background:#fef3c7; color:#92400e; border:1px solid #92400e; }
        table { width:100%; border-collapse: collapse; margin-top:8px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; font-size:12px; }
        th { background:#f3f4f6; font-weight:700; }
        .small { font-size:11px; color:#555; }
      </style>
    `;

    // Overall summary totals
    let totalPresent = 0,
      totalAbsent = 0,
      totalLate = 0,
      totalRows = 0;
    entries.forEach((entry) => {
      entry.records.forEach((r: any) => {
        totalRows++;
        if (r.status === "present") totalPresent++;
        if (r.status === "absent") totalAbsent++;
        if (r.status === "late") totalLate++;
      });
    });

    const header = `<h1>Attendance Export</h1>
      <div class="small">Date range: ${formattedFrom} — ${formattedTo}</div>
      <div class="summary">
        <div class="chip present">Present: ${totalPresent}</div>
        <div class="chip absent">Absent: ${totalAbsent}</div>
        <div class="chip late">Late: ${totalLate}</div>
        <div class="chip" style="background:#e5e7eb; color:#374151;">Rows: ${totalRows}</div>
      </div>
    `;

    // Rows for table
    const rowsHtml = entries
      .flatMap(
        (entry: any) =>
          (entry.records || []).map(
            (r: any) =>
              `<tr>
                 <td>${entry.date}</td>
                 <td>${String(r.student_id)}</td>
                 <td>${String(r.status).toUpperCase()}</td>
               </tr>`
          )
      )
      .join("\n");

    const table = `
      <table>
        <thead>
          <tr><th>Date</th><th>Student ID</th><th>Status</th></tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
    `;

    return `<!doctype html><html><head>${style}</head><body>${header}${table}</body></html>`;
  };

  const exportPDF = async () => {
    try {
      if (!history || history.length === 0) {
        Alert.alert("Export", "No attendance data to export.");
        return;
      }

      // Build HTML from history
      const html = buildHTMLForPDF(history);

      // Create PDF file (expo-print)
      const { uri } = await Print.printToFileAsync({ html });

      if (!uri) {
        throw new Error("Could not create PDF file");
      }

      // On Android uri is file://... ; share
      await Sharing.shareAsync(uri, {
        mimeType: "application/pdf",
        dialogTitle: "Export Attendance (PDF)",
      });
    } catch (err: any) {
      console.error("exportPDF error", err);
      Alert.alert("Export failed", err.message || "Could not export PDF");
    }
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "600", marginBottom: 20 }}>
        Attendance History
      </Text>

      {/* FROM DATE */}
      <TouchableOpacity
        onPress={() => setShowFromPicker(true)}
        style={{
          borderWidth: 1,
          padding: 14,
          borderRadius: 8,
          marginBottom: 12,
          backgroundColor: "#fafafa",
        }}
      >
        <Text style={{ fontSize: 16 }}>
          From: <Text style={{ fontWeight: "600" }}>{formattedFrom}</Text>
        </Text>
      </TouchableOpacity>

      {showFromPicker && (
        <DateTimePicker
          value={fromDate}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={(_, selectedDate) => {
            setShowFromPicker(false);
            if (selectedDate) setFromDate(selectedDate);
          }}
        />
      )}

      {/* TO DATE */}
      <TouchableOpacity
        onPress={() => setShowToPicker(true)}
        style={{
          borderWidth: 1,
          padding: 14,
          borderRadius: 8,
          marginBottom: 16,
          backgroundColor: "#fafafa",
        }}
      >
        <Text style={{ fontSize: 16 }}>
          To: <Text style={{ fontWeight: "600" }}>{formattedTo}</Text>
        </Text>
      </TouchableOpacity>

      {showToPicker && (
        <DateTimePicker
          value={toDate}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={(_, selectedDate) => {
            setShowToPicker(false);
            if (selectedDate) setToDate(selectedDate);
          }}
        />
      )}

      {/* FETCH BUTTON */}
      <TouchableOpacity
        onPress={fetchHistory}
        style={{
          padding: 16,
          backgroundColor: "#111827",
          borderRadius: 10,
        }}
      >
        <Text style={{ color: "white", textAlign: "center", fontSize: 17 }}>
          Fetch Attendance
        </Text>
      </TouchableOpacity>

      {/* LOADING */}
      {loading && (
        <View style={{ marginTop: 30 }}>
          <ActivityIndicator size="large" />
        </View>
      )}

      {/* EMPTY */}
      {!loading && history.length === 0 && (
        <Text style={{ marginTop: 20, color: "#777", textAlign: "center" }}>
          No attendance found.
        </Text>
      )}

      {/* COLLAPSIBLE COLOR LEGEND */}
      <View
        style={{
          backgroundColor: "#f3f4f6",
          padding: 12,
          borderRadius: 10,
          marginTop: 20,
          marginBottom: 10,
          borderWidth: 1,
          borderColor: "#e5e7eb",
        }}
      >
        {/* Header */}
        <TouchableOpacity
          onPress={() => {
            LayoutAnimation.configureNext(
              LayoutAnimation.Presets.easeInEaseOut
            );
            setShowLegend(!showLegend);
          }}
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: "600" }}>Color Legend</Text>

          <Text style={{ fontSize: 20 }}>{showLegend ? "▲" : "▼"}</Text>
        </TouchableOpacity>

        {/* Collapsible Body */}
        {showLegend && (
          <View style={{ marginTop: 12, gap: 8 }}>
            {/* Present */}
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
              <View
                style={{
                  width: 16,
                  height: 16,
                  backgroundColor: "#d1fae5",
                  borderRadius: 4,
                  borderWidth: 1,
                  borderColor: "#065f46",
                }}
              />
              <Text style={{ color: "#065f46", fontWeight: "600" }}>
                Present
              </Text>
            </View>

            {/* Absent */}
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
              <View
                style={{
                  width: 16,
                  height: 16,
                  backgroundColor: "#fee2e2",
                  borderRadius: 4,
                  borderWidth: 1,
                  borderColor: "#991b1b",
                }}
              />
              <Text style={{ color: "#991b1b", fontWeight: "600" }}>
                Absent
              </Text>
            </View>

            {/* Late */}
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
              <View
                style={{
                  width: 16,
                  height: 16,
                  backgroundColor: "#fef3c7",
                  borderRadius: 4,
                  borderWidth: 1,
                  borderColor: "#92400e",
                }}
              />
              <Text style={{ color: "#92400e", fontWeight: "600" }}>Late</Text>
            </View>
          </View>
        )}
      </View>

      {/* EXPORT BUTTONS */}
      {!loading && history.length > 0 && (
        <View
          style={{
            flexDirection: "row",
            gap: 10,
            marginTop: 10,
            marginBottom: 5,
          }}
        >
          <TouchableOpacity
            onPress={exportXLSX}
            style={{
              flex: 1,
              backgroundColor: "#2563eb",
              padding: 12,
              borderRadius: 8,
            }}
          >
            <Text
              style={{ color: "white", textAlign: "center", fontWeight: "600" }}
            >
              Export XLSX
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={exportPDF}
            style={{
              flex: 1,
              backgroundColor: "#065f46",
              padding: 12,
              borderRadius: 8,
            }}
          >
            <Text
              style={{ color: "white", textAlign: "center", fontWeight: "600" }}
            >
              Export PDF
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* STATUS FILTER BUTTONS */}
      {!loading && history.length > 0 && (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            marginTop: 10,
            marginBottom: 10,
          }}
        >
          {[
            { label: "All", value: "all", color: "#374151" },
            { label: "Present", value: "present", color: "#16a34a" },
            { label: "Absent", value: "absent", color: "#dc2626" },
            { label: "Late", value: "late", color: "#d97706" },
          ].map((btn) => (
            <TouchableOpacity
              key={btn.value}
              onPress={() => handleFilterChange(btn.value as any)}
              style={{
                paddingVertical: 6,
                paddingHorizontal: 10,
                borderRadius: 8,
                backgroundColor:
                  filter === btn.value ? btn.color : "#e5e7eb",
              }}
            >
              <Text
                style={{
                  color: filter === btn.value ? "white" : "#374151",
                  fontWeight: "600",
                }}
              >
                {btn.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* ATTENDANCE HISTORY LIST */}
      {!loading && history.length > 0 && (
        <View style={{ marginTop: 10 }}>
          {history.map((entry: any) => {
            const presentCount = entry.records.filter(
              (r: any) => r.status === "present"
            ).length;
            const absentCount = entry.records.filter(
              (r: any) => r.status === "absent"
            ).length;
            const lateCount = entry.records.filter(
              (r: any) => r.status === "late"
            ).length;

            // FILTER LOGIC
            const filteredRecords =
              filter === "all"
                ? entry.records
                : entry.records.filter((r: any) => r.status === filter);

            return (
              <View
                key={entry._id}
                style={{
                  marginBottom: 20,
                  padding: 16,
                  backgroundColor: "#fafafa",
                  borderRadius: 10,
                  borderWidth: 1,
                  borderColor: "#ddd",
                }}
              >
                <Text style={{ fontSize: 18, fontWeight: "600" }}>
                  Date: {entry.date}
                </Text>

                {/* SUMMARY CHIPS */}
                <View
                  style={{
                    flexDirection: "row",
                    marginTop: 10,
                    marginBottom: 10,
                    gap: 10,
                  }}
                >
                  <View
                    style={{
                      backgroundColor: "#d1fae5",
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderRadius: 20,
                    }}
                  >
                    <Text style={{ color: "#065f46", fontWeight: "600" }}>
                      Present: {presentCount}
                    </Text>
                  </View>

                  <View
                    style={{
                      backgroundColor: "#fee2e2",
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderRadius: 20,
                    }}
                  >
                    <Text style={{ color: "#991b1b", fontWeight: "600" }}>
                      Absent: {absentCount}
                    </Text>
                  </View>

                  <View
                    style={{
                      backgroundColor: "#fef3c7",
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderRadius: 20,
                    }}
                  >
                    <Text style={{ color: "#92400e", fontWeight: "600" }}>
                      Late: {lateCount}
                    </Text>
                  </View>
                </View>

                {/* FILTERED RECORDS */}
                <View style={{ marginTop: 8 }}>
                  {filteredRecords.map((rec: any, index: number) => (
                    <Text
                      key={index}
                      style={{
                        paddingVertical: 4,
                        color: "#333",
                        opacity: 0.95,
                      }}
                    >
                      • {rec.student_id}: {rec.status.toUpperCase()}
                    </Text>
                  ))}
                </View>
              </View>
            );
          })}
        </View>
      )}
    </ScrollView>
  );
}
