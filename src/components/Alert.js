import React from "react";

export default function Alert({ alert }) {
  if (!alert) return null; // Safe: React won't render anything if no alert

  return (
    <div className={`alert alert-${alert.type || "success"} alert-dismissible fade show`} role="alert">
      {alert.msg}
    </div>
  );
}
