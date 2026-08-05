# ❤️ Pulse Check Backend API

This is the backend RESTful API for the **Pulse Check** application. It manages heart rate (BPM) logs, notes, and blood pressure readings using **Node.js**, **Express**, and **MongoDB**.

---

## 🚀 Features

- 📥 **Fetch Pulse Logs:** Retrieve all recorded pulse entries sorted by newest first.
- ➕ **Add Pulse Log:** Save new pulse readings with BPM, optional notes, and blood pressure.
- 🗑️ **Delete Pulse Log:** Remove a pulse log entry by its unique ID.
- 🌐 **CORS Enabled:** Configured for seamless cross-origin requests from frontend apps (Flutter Web/Mobile).

---

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (via Mongoose ODM)
- **Middleware:** CORS, Express JSON Parser

---

## 📂 API Endpoints

| Method | Endpoint | Description | Request Body Example |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/pulses` | Get all pulse entries | N/A |
| **POST** | `/api/pulses` | Create a new pulse log | `{"bpm": 80, "note": "Resting pulse"}` |
| **DELETE** | `/api/pulses/:id` | Delete a pulse log by ID | N/A |

### 📝 Sample Request Body (POST `/api/pulses`)
```json
{
  "bpm": 80,
  "note": "Updated pulse after walking",
  "bloodPressure": {
    "systolic": 120,
    "diastolic": 80
  }
}
