import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import TaskModal from '../components/TaskModal';
import api from '../api/axios';
import { Plus, Clock, CheckCircle2, Circle } from 'lucide-react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        fetchTasks();
        const stompClient = setupWebSocket();
        return () => stompClient && stompClient.deactivate();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await api.get('tasks');
            setTasks(response.data);
        } catch (err) {
            console.error('Failed to fetch tasks');
        } finally {
            setLoading(false);
        }
    };

    const setupWebSocket = () => {
        const client = new Client({
            brokerURL: 'ws://localhost:8080/ws', // For SockJS, we might need to use a different approach with Client.webSocketFactory
            webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
            onConnect: () => {
                client.subscribe('/topic/tasks', (message) => {
                    const updatedTask = JSON.parse(message.body);
                    setTasks((prev) => {
                        const index = prev.findIndex((t) => t.id === updatedTask.id);
                        if (index !== -1) {
                            const newTasks = [...prev];
                            newTasks[index] = updatedTask;
                            return newTasks;
                        }
                        return [...prev, updatedTask];
                    });
                });
            },
            debug: (str) => {
                console.log(str);
            },
            reconnectDelay: 5000,
            heartbeatIncoming: 4000,
            heartbeatOutgoing: 4000,
        });

        client.activate();
        return client;
    };

    const createTask = async (values) => {
        try {
            await api.post('tasks', values);
            fetchTasks();
        } catch (err) {
            console.error('Failed to create task');
        }
    };

    const toggleTaskStatus = async (task) => {
        const newStatus = task.status === 'DONE' ? 'TODO' : 'DONE';
        try {
            await api.put(`tasks/${task.id}`, { ...task, status: newStatus });
            fetchTasks();
        } catch (err) {
            console.error('Failed to update task');
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'DONE': return <CheckCircle2 className="text-green-500 h-6 w-6" />;
            case 'IN_PROGRESS': return <Clock className="text-yellow-500 h-6 w-6" />;
            default: return <Circle className="text-gray-500 h-6 w-6" />;
        }
    };

    return (
        <Layout>
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-4xl font-extrabold text-white mb-2">My Tasks</h1>
                    <p className="text-gray-400">Manage your daily goals and track progress</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-blue-900/40 transition-all hover:scale-105 active:scale-95"
                >
                    <Plus className="h-5 w-5" />
                    <span>New Task</span>
                </button>
            </div>

            <TaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={createTask}
            />

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tasks.map((task) => (
                        <div
                            key={task.id}
                            className="bg-gray-900 border border-gray-800 p-6 rounded-2xl hover:border-blue-500/50 transition-all group"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <button onClick={() => toggleTaskStatus(task)} className="transition-transform hover:scale-110">
                                    {getStatusIcon(task.status)}
                                </button>
                                <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${task.status === 'DONE' ? 'bg-green-500/10 text-green-500' :
                                    task.status === 'IN_PROGRESS' ? 'bg-yellow-500/10 text-yellow-500' :
                                        'bg-gray-700/50 text-gray-400'
                                    }`}>
                                    {task.status}
                                </span>
                            </div>
                            <h3 className={`text-xl font-bold mb-2 ${task.status === 'DONE' ? 'line-through text-gray-500' : 'text-white'}`}>
                                {task.title}
                            </h3>
                            <p className="text-gray-400 text-sm mb-4 line-clamp-2">{task.description}</p>
                            <div className="pt-4 border-t border-gray-800 flex justify-between items-center">
                                <span className="text-xs text-gray-500 flex items-center space-x-1">
                                    <Clock className="h-3 w-3" />
                                    <span>{new Date(task.createdAt).toLocaleDateString()}</span>
                                </span>
                            </div>
                        </div>
                    ))}
                    {tasks.length === 0 && (
                        <div className="col-span-full bg-gray-900/50 border border-dashed border-gray-800 rounded-3xl p-16 text-center">
                            <p className="text-gray-500 text-lg">No tasks found. Create your first task to get started!</p>
                        </div>
                    )}
                </div>
            )}
        </Layout>
    );
};

export default Dashboard;
