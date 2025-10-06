import * as FileSystem from "expo-file-system/legacy"; // ✅ use legacy for now
import * as Sharing from "expo-sharing";
import * as XLSX from "xlsx";

const convertToIST = (utcDate) => {
  return new Date(utcDate).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const exportOrdersToExcel = async (orders) => {
  if (!orders || orders.length === 0) {
    alert("No orders to export!");
    return;
  }

   if (orders.length > 500) {
    const proceed = confirm("Exporting a large dataset may be slow. Continue?");
    if (!proceed) return;
  }

  const data = orders.map((order) => ({
    orderId: order.orderId,
    order_created_at: convertToIST(order.order_created_at),
    order_amount: order.order_amount,
    orderItems: order.orderItems.map((item) => item.title).join(", "),
  }));

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Orders");

  const wbout = XLSX.write(wb, { type: "base64", bookType: "xlsx" });

  const date = new Date();
  const fileName = `orders_${date
    .toISOString()
    .slice(0, 10)
    .replace(/-/g, "")}_${date.getTime()}.xlsx`;

  const fileUri = FileSystem.cacheDirectory + fileName;

  // ✅ works with legacy
  await FileSystem.writeAsStringAsync(fileUri, wbout, {
    encoding: "base64",
  });

  if (!(await Sharing.isAvailableAsync())) {
    alert("Sharing is not available on this device");
    return;
  }

  await Sharing.shareAsync(fileUri);
};
