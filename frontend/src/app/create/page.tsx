"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
export default function CreateTask() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const titleRegex = /^[a-zA-Z0-9 ]+$/;

  const titleError =
    !title.trim()
      ? "Title is required"
      : title.length > 15
        ? "Title cannot exceed 15 characters"
        : !titleRegex.test(title)
          ? "Only letters, numbers and spaces are allowed test123test"
          : "";

  const isFormValid =
    !titleError;
    



  const createTask = async () => {
    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/api/tasks",
        {
          title,
          description,
          status,
          priority,
          dueDate,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      router.push("/dashboard");
    } catch (error) {
      console.log(error);
      alert("Failed to create task");
    }
  };
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 500,
          background: "#fff",
          padding: 25,
          borderRadius: 12,
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>
          Create New Task
        </h2>

        {/* TITLE */}
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
        />

        {titleError && (
          <p
            style={{
              color: "red",
              fontSize: "12px",
              marginTop: "4px",
            }}
          >
            {titleError}
          </p>
        )}

        {/* DESCRIPTION */}
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
          style={{ ...inputStyle, height: 80 }}
        />

        {/* STATUS */}
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={inputStyle}
        >
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>

        {/* PRIORITY */}
        <select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value)
          }
          style={inputStyle}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        {/* DATE */}
        <input
          type="date"
          value={dueDate}
          onChange={(e) =>
            setDueDate(e.target.value)
          }
          style={inputStyle}
        />

        {/* BUTTONS */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 20,
          }}
        >
          <button
            onClick={() => router.push("/dashboard")}
            style={cancelBtn}
          >
            Cancel
          </button>

          <button
            onClick={createTask}
            disabled={!isFormValid}
           style={{
    ...createBtn,
    opacity: !isFormValid ? 0.5 : 1,
    cursor: !isFormValid
      ? "not-allowed"
      : "pointer",
  }}
          >
            Create Task
          </button>
        </div>
      </div>
    </div>
  );
}

/* STYLES */
const inputStyle = {
  width: "100%",
  padding: 10,
  marginTop: 10,
  borderRadius: 6,
  border: "1px solid #ccc",
};

const createBtn = {
  padding: "10px 16px",
  background: "#16a34a",
  color: "white",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
};

const cancelBtn = {
  padding: "10px 16px",
  background: "#ef4444",
  color: "white",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
};