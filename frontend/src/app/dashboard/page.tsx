"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Dashboard() {
    const router = useRouter();

    const [tasks, setTasks] = useState<any[]>([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [totalPages, setTotalPages] = useState(1);
    const [page, setPage] = useState(1);
    const [dark, setDark] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/login");
        }
    }, []);

    useEffect(() => {
        if (page < 1) return;
        loadTasks();
    }, [page, search, status]);

    const loadTasks = async () => {
        const token = localStorage.getItem("token");

        const response = await axios.get(
            "http://localhost:5000/api/tasks",
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                params: {
                    search: search || "",
                    status: status || "",
                    page: page || 1,
                    limit: 5,
                },
            }
        );

        setTasks(response.data.tasks);
        setTotalPages(response.data.totalPages);
    };

    const deleteTask = async (id: number) => {
        const token = localStorage.getItem("token");

        await axios.delete(
            `http://localhost:5000/api/tasks/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        loadTasks();
    };

    const toggleStatus = async (task: any) => {
        const token = localStorage.getItem("token");

        await axios.patch(
            `http://localhost:5000/api/tasks/${task.id}`,
            {
                status:
                    task.status === "Completed"
                        ? "Pending"
                        : "Completed",
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        loadTasks();
    };

    const logout = () => {
        localStorage.removeItem("token");
        router.push("/login");
    };

    return (
        <div
            style={{
                padding: "30px",
                background: dark ? "#0f0f0f" : "#f5f7fb",
                minHeight: "100vh",
                color: dark ? "#fff" : "#000",
                fontFamily: "Arial",
            }}
        >
            {/* TOP BAR */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 20,
                }}
            >
                <h1 style={{ margin: 0 }}>Task Dashboard</h1>

                <div>
                    <Link
                        href="/create"
                        style={{
                            padding: "8px 12px",
                            background: "#4f46e5",
                            color: "white",
                            borderRadius: 6,
                            marginRight: 10,
                            textDecoration: "none",
                        }}
                    >
                        + New Task
                    </Link>

                    <button
                        onClick={() => setDark(!dark)}
                        style={{
                            padding: "8px 12px",
                            background: dark ? "#fff" : "#111",
                            color: dark ? "#000" : "#fff",
                            borderRadius: 6,
                            border: "none",
                            cursor: "pointer",
                            marginRight: 10,
                        }}
                    >
                        {dark ? "Light Mode" : "Dark Mode"}
                    </button>

                    {/* LOGOUT BUTTON */}
                    <button
                        onClick={logout}
                        style={{
                            padding: "8px 12px",
                            background: "#ef4444",
                            color: "white",
                            borderRadius: 6,
                            border: "none",
                            cursor: "pointer",
                        }}
                    >
                        Logout
                    </button>
                </div>
            </div>

            {/* FILTER SECTION */}
            <div
                style={{
                    display: "flex",
                    gap: 10,
                    marginBottom: 20,
                    flexWrap: "wrap",
                }}
            >
                <input
                    placeholder="Search tasks by title or description..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                    style={{
                        padding: 10,
                        borderRadius: 6,
                        border: "1px solid #ccc",
                        flex: 1,
                        background: dark ? "#1f1f1f" : "#fff",
                        color: dark ? "#fff" : "#000",
                    }}
                />

                <select
                    value={status}
                    onChange={(e) => {
                        setStatus(e.target.value);
                        setPage(1);
                    }}
                    style={{
                        padding: 10,
                        borderRadius: 6,
                        border: "1px solid #ccc",
                        background: dark ? "#1f1f1f" : "#fff",
                        color: dark ? "#fff" : "#000",
                    }}
                >
                    <option value="">All</option>
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                </select>
            </div>

            {/* TASK LIST */}
            {tasks.length === 0 ? (
                <div
                    style={{
                        textAlign: "center",
                        marginTop: 50,
                        opacity: 0.7,
                    }}
                >
                    No Tasks Found
                </div>
            ) : (
                tasks.map((task) => (
                    <div
                        key={task.id}
                        style={{
                            background: dark ? "#1f1f1f" : "#fff",
                            padding: 20,
                            borderRadius: 12,
                            marginBottom: 15,
                            boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
                        }}
                    >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <h2 style={{ margin: 0 }}>
                                <b>Title:</b> {task.title}
                            </h2>
                        </div>

                        <p style={{ margin: "10px 0", opacity: 0.8 }}>
                            <b>Description:</b> {task.description}
                        </p>

                        <div style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: 15
                        }}>

                            {/* BADGES */}
                            <div style={{ display: "flex", gap: 10 }}>
                                <span style={{
                                    padding: "4px 8px",
                                    borderRadius: 6,
                                    background: task.status === "Completed" ? "#16a34a" : "#f59e0b",
                                    color: "white",
                                    fontSize: 12,
                                }}>
                                    <b>Status:</b> {task.status}
                                </span>

                                <span style={{
                                    padding: "4px 8px",
                                    borderRadius: 6,
                                    background: "#6366f1",
                                    color: "white",
                                    fontSize: 12,
                                }}>
                                    <b>Priority:</b> {task.priority}
                                </span>
                            </div>

                        </div>

                        {/* ACTION BUTTONS */}
                        <div style={{ display: "flex", gap: 10 }}>
                            <button
                                onClick={() =>
                                    router.push(`/edit/${task.id}`)
                                }
                                style={{
                                    padding: "8px 12px",
                                    background: "#3b82f6",
                                    color: "white",
                                    border: "none",
                                    borderRadius: 6,
                                    cursor: "pointer",
                                }}
                            >
                                Edit
                            </button>

                            <button
                                onClick={() =>
                                    toggleStatus(task)
                                }
                                style={{
                                    padding: "8px 12px",
                                    background: "#22c55e",
                                    color: "white",
                                    border: "none",
                                    borderRadius: 6,
                                    cursor: "pointer",
                                }}
                            >
                                {task.status === "Completed"
                                    ? "Mark Pending"
                                    : "Mark Complete"}
                            </button>

                            <button
                                onClick={() =>
                                    deleteTask(task.id)
                                }
                                style={{
                                    padding: "8px 12px",
                                    background: "#ef4444",
                                    color: "white",
                                    border: "none",
                                    borderRadius: 6,
                                    cursor: "pointer",
                                }}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))
            )}

            {/* PAGINATION */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: 25,
                    gap: 10,
                }}
            >
                <button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                    style={{
                        padding: "8px 12px",
                        cursor:
                            page === 1 ? "not-allowed" : "pointer",
                        opacity: page === 1 ? 0.5 : 1,
                    }}
                >
                    Prev
                </button>

                <span>Page {page}</span>

                <button
                    disabled={page >= totalPages}
                    onClick={() => setPage(page + 1)}
                    style={{
                        padding: "8px 12px",
                        cursor:
                            page >= totalPages
                                ? "not-allowed"
                                : "pointer",
                        opacity: page >= totalPages ? 0.5 : 1,
                    }}
                >
                    Next
                </button>
            </div>
        </div>
    );
}